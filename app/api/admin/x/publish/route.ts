import {cookies} from "next/headers";
import {NextRequest,NextResponse} from "next/server";
import {createDecipheriv,createCipheriv,createHash,randomBytes} from "node:crypto";
import {ADMIN_COOKIE,verifyAdminSession} from "@/lib/admin-auth";
export const runtime="nodejs";
function key(){return createHash("sha256").update(process.env.ESSKAYPLAY_API_SECRET||"").digest();}
function decrypt(value:string){const b=Buffer.from(value,"base64url");const d=createDecipheriv("aes-256-gcm",key(),b.subarray(0,12));d.setAuthTag(b.subarray(12,28));return Buffer.concat([d.update(b.subarray(28)),d.final()]).toString("utf8");}
function encrypt(value:string){const iv=randomBytes(12),c=createCipheriv("aes-256-gcm",key(),iv),data=Buffer.concat([c.update(value,"utf8"),c.final()]);return Buffer.concat([iv,c.getAuthTag(),data]).toString("base64url");}
export async function POST(req:NextRequest){
 const jar=await cookies();if(!verifyAdminSession(jar.get(ADMIN_COOKIE)?.value))return NextResponse.json({error:"Unauthorized"},{status:401});
 const raw=jar.get("x_user_token")?.value;if(!raw)return NextResponse.json({error:"Connect your X account first."},{status:409});
 const input=await req.json().catch(()=>({}));const title=String(input.title||"").trim(),excerpt=String(input.excerpt||"").trim(),slug=String(input.slug||"").trim();
 if(!title||!slug)return NextResponse.json({error:"Article title and URL are required."},{status:400});
 let token:any;try{token=JSON.parse(decrypt(raw));}catch{return NextResponse.json({error:"X connection expired. Please reconnect."},{status:401});}
 let cookieUpdate:string|undefined;
 if(token.refresh_token&&token.expires_at&&Date.now()>token.expires_at){
  const form=new URLSearchParams({grant_type:"refresh_token",refresh_token:token.refresh_token,client_id:process.env.X_CLIENT_ID||""});if(process.env.X_CLIENT_SECRET)form.set("client_secret",process.env.X_CLIENT_SECRET);
  const refreshed=await fetch("https://api.x.com/2/oauth2/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:form,cache:"no-store"});const next=await refreshed.json();
  if(!refreshed.ok||!next.access_token)return NextResponse.json({error:"X token refresh failed. Please reconnect your account."},{status:401});
  token={...token,...next,expires_at:Date.now()+(Number(next.expires_in||7200)-60)*1000};cookieUpdate=encrypt(JSON.stringify(token));
 }
 const url=new URL("/news/"+slug,req.nextUrl.origin).toString();
 const suffix=" "+url+" #News";
 const max=280-suffix.length;
 const lead=title.length>max?title.slice(0,Math.max(0,max-1)).trimEnd()+"…":title;
 const desc=excerpt? " "+excerpt.slice(0,Math.max(0,280-(lead+suffix).length-1)).trimEnd():"";
 const text=lead+desc+suffix;
 const posted=await fetch("https://api.x.com/2/tweets",{method:"POST",headers:{Authorization:"Bearer "+token.access_token,"Content-Type":"application/json"},body:JSON.stringify({text}),cache:"no-store"});
 const data=await posted.json().catch(()=>({}));
 const response=NextResponse.json(posted.ok?{ok:true,post_id:data.data?.id,url:data.data?.id?"https://x.com/i/web/status/"+data.data.id:null}:{ok:false,error:data.detail||data.title||data.errors?.[0]?.message||"X API rejected the post."},{status:posted.ok?200:502});
 if(cookieUpdate)response.cookies.set("x_user_token",cookieUpdate,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:60*60*24*180});
 return response;
}
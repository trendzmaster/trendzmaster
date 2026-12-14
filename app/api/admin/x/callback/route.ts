import {cookies} from "next/headers";
import {NextRequest,NextResponse} from "next/server";
import {createCipheriv,createHash,randomBytes} from "node:crypto";
import {ADMIN_COOKIE,verifyAdminSession} from "@/lib/admin-auth";
export const runtime="nodejs";
function encrypt(value:string){const key=createHash("sha256").update(process.env.ESSKAYPLAY_API_SECRET||"").digest();const iv=randomBytes(12);const cipher=createCipheriv("aes-256-gcm",key,iv);const data=Buffer.concat([cipher.update(value,"utf8"),cipher.final()]);return Buffer.concat([iv,cipher.getAuthTag(),data]).toString("base64url");}
export async function GET(req:NextRequest){
 const jar=await cookies();const back=new URL("/admin/news",req.url);
 if(!verifyAdminSession(jar.get(ADMIN_COOKIE)?.value)){back.searchParams.set("x","unauthorized");return NextResponse.redirect(back);}
 const code=req.nextUrl.searchParams.get("code"),state=req.nextUrl.searchParams.get("state");
 if(!code||!state||state!==jar.get("x_oauth_state")?.value){back.searchParams.set("x","state_error");return NextResponse.redirect(back);}
 const clientId=process.env.X_CLIENT_ID,clientSecret=process.env.X_CLIENT_SECRET,redirectUri=process.env.X_REDIRECT_URI,verifier=jar.get("x_oauth_verifier")?.value;
 if(!clientId||!redirectUri||!verifier){back.searchParams.set("x","config_error");return NextResponse.redirect(back);}
 const body=new URLSearchParams({grant_type:"authorization_code",code,redirect_uri:redirectUri,code_verifier:verifier});
 body.set("client_id",clientId);if(clientSecret)body.set("client_secret",clientSecret);
 const tokenRes=await fetch("https://api.x.com/2/oauth2/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body,cache:"no-store"});
 const token=await tokenRes.json();
 if(!tokenRes.ok||!token.access_token){back.searchParams.set("x","token_error");return NextResponse.redirect(back);}
 const meRes=await fetch("https://api.x.com/2/users/me",{headers:{Authorization:"Bearer "+token.access_token},cache:"no-store"});
 const me=await meRes.json();
 const payload={...token,expires_at:Date.now()+(Number(token.expires_in||7200)-60)*1000,account:me.data?.username||me.data?.name||"Connected X account",user_id:me.data?.id};
 const response=NextResponse.redirect(new URL("/admin/news?x=connected",req.url));
 response.cookies.set("x_user_token",encrypt(JSON.stringify(payload)),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:60*60*24*180});
 response.cookies.delete("x_oauth_state");response.cookies.delete("x_oauth_verifier");
 return response;
}
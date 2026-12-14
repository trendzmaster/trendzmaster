import {cookies} from "next/headers";
import {NextResponse} from "next/server";
import {randomBytes,createHash} from "node:crypto";
import {ADMIN_COOKIE,verifyAdminSession} from "@/lib/admin-auth";
export const runtime="nodejs";
function b64(v:Buffer){return v.toString("base64url");}
export async function GET(){
 const jar=await cookies();
 if(!verifyAdminSession(jar.get(ADMIN_COOKIE)?.value))return NextResponse.json({error:"Unauthorized"},{status:401});
 const clientId=process.env.X_CLIENT_ID;
 const redirectUri=process.env.X_REDIRECT_URI;
 if(!clientId||!redirectUri)return NextResponse.json({error:"X_CLIENT_ID and X_REDIRECT_URI must be configured in Vercel."},{status:503});
 const state=b64(randomBytes(24)),verifier=b64(randomBytes(48));
 const challenge=b64(createHash("sha256").update(verifier).digest());
 const url=new URL("https://x.com/i/oauth2/authorize");
 url.searchParams.set("response_type","code");url.searchParams.set("client_id",clientId);
 url.searchParams.set("redirect_uri",redirectUri);url.searchParams.set("scope","tweet.read tweet.write users.read offline.access");
 url.searchParams.set("state",state);url.searchParams.set("code_challenge",challenge);url.searchParams.set("code_challenge_method","S256");
 const res=NextResponse.redirect(url);
 const opts={httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax" as const,path:"/",maxAge:600};
 res.cookies.set("x_oauth_state",state,opts);res.cookies.set("x_oauth_verifier",verifier,opts);
 return res;
}
import {cookies} from "next/headers";
import {NextResponse} from "next/server";
import {createDecipheriv,createHash} from "node:crypto";
import {ADMIN_COOKIE,verifyAdminSession} from "@/lib/admin-auth";
export const runtime="nodejs";
function decrypt(value:string){const b=Buffer.from(value,"base64url");const key=createHash("sha256").update(process.env.ESSKAYPLAY_API_SECRET||"").digest();const decipher=createDecipheriv("aes-256-gcm",key,b.subarray(0,12));decipher.setAuthTag(b.subarray(12,28));return Buffer.concat([decipher.update(b.subarray(28)),decipher.final()]).toString("utf8");}
export async function GET(){const jar=await cookies();if(!verifyAdminSession(jar.get(ADMIN_COOKIE)?.value))return NextResponse.json({error:"Unauthorized"},{status:401});try{const raw=jar.get("x_user_token")?.value;if(!raw)return NextResponse.json({connected:false});const token=JSON.parse(decrypt(raw));return NextResponse.json({connected:true,account:token.account||"X account"});}catch{return NextResponse.json({connected:false});}}
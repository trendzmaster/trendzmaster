import {cookies} from "next/headers";
import {NextResponse} from "next/server";
import {ADMIN_COOKIE,verifyAdminSession} from "@/lib/admin-auth";
export const runtime="nodejs";
export async function POST(){const jar=await cookies();if(!verifyAdminSession(jar.get(ADMIN_COOKIE)?.value))return NextResponse.json({error:"Unauthorized"},{status:401});const response=NextResponse.json({ok:true});response.cookies.delete("x_user_token");return response;}
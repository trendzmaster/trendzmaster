import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-auth";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
async function authorized() {
 const jar=await cookies();
 if(!verifyAdminSession(jar.get(ADMIN_COOKIE)?.value)) return false;
 return Boolean(process.env.ESSKAYPLAY_API_URL && process.env.ESSKAYPLAY_API_SECRET);
}
async function call(path:string,method:string,body?:BodyInit,contentType?:string) {
 const headers=new Headers({Authorization:"Bearer "+process.env.ESSKAYPLAY_API_SECRET});
 if(contentType) headers.set("Content-Type",contentType);
 const res=await fetch(new URL(path,process.env.ESSKAYPLAY_API_URL),{method,headers,body,cache:"no-store"});
 const data=await res.json().catch(()=>({error:"Invalid API response"}));
 return NextResponse.json(data,{status:res.status,headers:{"Cache-Control":"no-store"}});
}

export async function GET(){if(!await authorized())return NextResponse.json({error:"Unauthorized or API not configured"},{status:401});return call("/api/admin/titles","GET");}
export async function POST(req:Request){if(!await authorized())return NextResponse.json({error:"Unauthorized or API not configured"},{status:401});const b=await req.json();return call("/api/admin/titles","POST",JSON.stringify(b),"application/json");}

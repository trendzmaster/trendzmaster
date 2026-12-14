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

export async function POST(req:Request){if(!await authorized())return NextResponse.json({error:"Unauthorized or API not configured"},{status:401});const incoming=await req.formData();const file=incoming.get("file");if(!(file instanceof File))return NextResponse.json({error:"Choose a file"},{status:400});const form=new FormData();form.append("file",file,file.name);return call("/api/admin/upload","POST",form);}

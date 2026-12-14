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

type Ctx={params:Promise<{id:string}>};
export async function PUT(req:Request,ctx:Ctx){if(!await authorized())return NextResponse.json({error:"Unauthorized or API not configured"},{status:401});const {id}=await ctx.params;return call("/api/admin/titles/"+encodeURIComponent(id),"PUT",JSON.stringify(await req.json()),"application/json");}
export async function DELETE(_req:Request,ctx:Ctx){if(!await authorized())return NextResponse.json({error:"Unauthorized or API not configured"},{status:401});const {id}=await ctx.params;return call("/api/admin/titles/"+encodeURIComponent(id),"DELETE");}

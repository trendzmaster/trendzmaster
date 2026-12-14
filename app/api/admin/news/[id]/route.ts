import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-auth";
export const runtime="nodejs";
export const dynamic="force-dynamic";
async function authorized(){const jar=await cookies();return verifyAdminSession(jar.get(ADMIN_COOKIE)?.value)&&Boolean(process.env.ESSKAYPLAY_API_URL&&process.env.ESSKAYPLAY_API_SECRET);}
async function call(id:string,method:string,body?:BodyInit){const headers=new Headers({Authorization:"Bearer "+process.env.ESSKAYPLAY_API_SECRET});if(body)headers.set("Content-Type","application/json");const response=await fetch(new URL("/api/admin/news/"+encodeURIComponent(id),process.env.ESSKAYPLAY_API_URL),{method,headers,body,cache:"no-store"});const data=await response.json().catch(()=>({error:"Invalid API response"}));return NextResponse.json(data,{status:response.status,headers:{"Cache-Control":"no-store"}});}
export async function PUT(request:Request,{params}:{params:Promise<{id:string}>}){if(!await authorized())return NextResponse.json({error:"Unauthorized"},{status:401});return call((await params).id,"PUT",JSON.stringify(await request.json()));}
export async function DELETE(_request:Request,{params}:{params:Promise<{id:string}>}){if(!await authorized())return NextResponse.json({error:"Unauthorized"},{status:401});return call((await params).id,"DELETE");}

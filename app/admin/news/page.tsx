import {cookies} from "next/headers";
import {redirect} from "next/navigation";
import {ADMIN_COOKIE,verifyAdminSession} from "@/lib/admin-auth";
import NewsAdmin from "./news-admin";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export default async function AdminNewsPage(){const jar=await cookies();if(!verifyAdminSession(jar.get(ADMIN_COOKIE)?.value))redirect("/admin/login");return <NewsAdmin/>;}

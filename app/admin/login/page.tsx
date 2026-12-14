import Link from "next/link";
import LoginForm from "./login-form";
import "./login.css";
export const metadata = { title: "Owner Login | Trendzmaster", robots: { index: false, follow: false } };
export default function AdminLoginPage() {
  return <main className="login-shell"><div className="login-glow login-glow-one" /><div className="login-glow login-glow-two" /><Link className="login-brand" href="/"><span className="login-brand-mark">t</span><span>trendz<span>master</span></span></Link><section className="login-card"><div className="login-lock">⌑</div><div className="login-eyebrow">PRIVATE OWNER ACCESS</div><h1>Welcome back.</h1><p className="login-intro">Sign in to manage your Trendzmaster library.</p><LoginForm /><div className="login-security"><span /> Protected owner workspace</div></section><p className="login-footer">TRENDZMASTER · OWNER STUDIO</p></main>;
}

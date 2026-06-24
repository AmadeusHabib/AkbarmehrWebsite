import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { isAuthenticated } from "@/lib/auth";

export default async function AdminLoginPage() {
  if (await isAuthenticated()) redirect("/admin");
  return <main className="grid min-h-dvh place-items-center bg-[#211a16] p-5"><div className="w-full max-w-md rounded-[28px] bg-[#fffdf9] p-8 shadow-2xl sm:p-10"><p className="label">Private access</p><h1 className="mt-4 text-5xl">Content Studio</h1><p className="muted mt-4">Sign in to manage the website and messages.</p><LoginForm /></div></main>;
}

import Link from "next/link";
import { Award, BookOpen, FileMusic, LayoutDashboard, LogOut, MessageSquare, Music2, PenLine } from "lucide-react";
import { logout } from "@/lib/actions";

const links = [
  ["Dashboard", "/admin", LayoutDashboard],
  ["Site Content", "/admin/content", PenLine],
  ["Portfolio", "/admin/portfolio", Music2],
  ["Teaching", "/admin/teaching", BookOpen],
  ["Awards", "/admin/awards", Award],
  ["Publications & Notation", "/admin/publications", FileMusic],
  ["Messages", "/admin/messages", MessageSquare],
] as const;

export function AdminSidebar() {
  return (
    <aside className="border-b border-white/10 bg-[#211a16] text-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-72 lg:border-b-0 lg:border-r">
      <div className="flex h-full flex-col p-5 lg:p-7">
        <Link href="/admin" className="font-display text-2xl">M. Akbarmehr</Link><p className="mt-1 text-xs uppercase tracking-[.16em] text-[#cfb177]">Content studio</p>
        <nav className="mt-7 grid grid-cols-2 gap-1 sm:grid-cols-4 lg:flex lg:flex-col" aria-label="Admin navigation">{links.map(([label, href, Icon]) => <Link key={href} href={href} className="flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm text-[#d8cec6] transition hover:bg-white/10 hover:text-white"><Icon size={18} aria-hidden="true" /> <span>{label}</span></Link>)}</nav>
        <form action={logout} className="mt-4 lg:mt-auto"><button className="flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-sm text-[#d8cec6] hover:bg-white/10 hover:text-white"><LogOut size={18} /> Logout</button></form>
      </div>
    </aside>
  );
}

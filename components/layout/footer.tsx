import Link from "next/link";
import { getSiteContent } from "@/lib/content";

export async function Footer() {
  const content = await getSiteContent();
  return (
    <footer className="border-t border-[#e7d9ca] bg-[#211a16] text-[#f8f3eb]">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div><p className="font-display text-3xl">Mohammadreza Akbarmehr</p><p className="mt-3 max-w-sm text-sm text-[#cfc2b7]">Composer, researcher, and music educator based in {content.location}.</p></div>
        <div><p className="label !text-[#cfb177]">Explore</p><div className="mt-4 flex flex-col gap-2 text-sm"><Link href="/about">About</Link><Link href="/portfolio">Portfolio</Link><Link href="/contact">Contact</Link></div></div>
        <div><p className="label !text-[#cfb177]">Connect</p><div className="mt-4 flex flex-col gap-2 text-sm"><a href={`mailto:${content.email}`}>{content.email}</a><a href={content.instagram} target="_blank" rel="noreferrer">Instagram</a></div></div>
      </div>
      <div className="border-t border-white/10"><div className="container-shell flex flex-col gap-2 py-5 text-xs text-[#a99a8f] sm:flex-row sm:items-center sm:justify-between"><div className="flex flex-wrap gap-x-3 gap-y-1"><span>© {new Date().getFullYear()} Developer Habib Rahimi</span><a href="mailto:rahimii.habiib@gmail.com" className="transition-colors hover:text-white">rahimii.habiib@gmail.com</a><a href="https://habibrahimi.com" target="_blank" rel="noreferrer" className="transition-colors hover:text-white">habibrahimi.com</a></div><Link href="/admin/login">Admin</Link></div></div>
    </footer>
  );
}

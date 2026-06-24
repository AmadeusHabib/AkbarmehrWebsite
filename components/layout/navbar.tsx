"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Portfolio", "/portfolio"],
  ["Contact", "/contact"],
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-50 border-b border-[#e7d9ca] bg-[#fffdf9]/95 backdrop-blur">
      <nav className="container-shell flex min-h-20 items-center justify-between" aria-label="Primary navigation">
        <Link href="/" className="font-display text-xl leading-none" onClick={() => setOpen(false)}>
          M. Akbarmehr
        </Link>
        <button className="flex size-12 items-center justify-center rounded-full md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <div id="mobile-menu" className={cn("absolute left-0 right-0 top-full border-b border-[#e7d9ca] bg-[#fffdf9] p-5 shadow-lg md:static md:flex md:border-0 md:bg-transparent md:p-0 md:shadow-none", !open && "hidden md:flex")}>
          <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-8">
            {links.map(([label, href]) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return <Link key={href} href={href} onClick={() => setOpen(false)} className={cn("flex min-h-11 items-center border-b-2 border-transparent text-sm font-semibold transition-colors hover:text-[#9d6848] md:min-h-12", active && "border-[#c8906d] text-[#8a5738]")}>{label}</Link>;
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}

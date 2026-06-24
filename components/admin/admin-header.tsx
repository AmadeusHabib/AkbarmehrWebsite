import Link from "next/link";
import { ExternalLink } from "lucide-react";

export function AdminHeader({ title, description }: { title: string; description?: string }) {
  return <header className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><h1 className="text-4xl sm:text-5xl">{title}</h1>{description ? <p className="muted mt-2 max-w-2xl">{description}</p> : null}</div><Link href="/" target="_blank" className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-[#d5c2b0] px-4 text-sm font-bold">View website <ExternalLink size={16} /></Link></header>;
}

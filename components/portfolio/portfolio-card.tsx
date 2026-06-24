import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Music2 } from "lucide-react";
import type { PortfolioItem } from "@prisma/client";

export function PortfolioCard({ item, index = 0 }: { item: PortfolioItem; index?: number }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#e6d7c9] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(55,38,26,.1)]">
      <Link href={`/portfolio/${item.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-[#28211d]">
        {item.imageUrl ? <Image src={item.imageUrl} alt={`${item.title} artwork`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" /> : (
          <div className="score-lines absolute inset-0 flex items-center justify-center bg-[#f3e9dd]">
            <span className="font-display text-[7rem] leading-none text-[#c8906d]/55">{String(index + 1).padStart(2, "0")}</span>
            <Music2 className="absolute bottom-5 right-5 text-[#7d5842]" aria-hidden="true" />
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-4 text-xs font-bold uppercase tracking-[.12em] text-[#8a6148]"><span>{item.category}</span><span>{item.year}</span></div>
        <h2 className="mt-4 text-[1.65rem] leading-tight"><Link href={`/portfolio/${item.slug}`}>{item.title}</Link></h2>
        <p className="muted mt-3 line-clamp-3 text-sm">{item.shortDescription}</p>
        <Link href={`/portfolio/${item.slug}`} className="mt-6 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-[#684631]">View project <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
    </article>
  );
}

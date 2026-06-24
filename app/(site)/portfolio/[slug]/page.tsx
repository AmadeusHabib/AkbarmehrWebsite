import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, FileMusic, Headphones } from "lucide-react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = await prisma.portfolioItem.findUnique({ where: { slug } });
  return item ? { title: `${item.title} | Mohammadreza Akbarmehr`, description: item.shortDescription } : {};
}

export default async function PortfolioDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await prisma.portfolioItem.findFirst({ where: { slug, isPublished: true } });
  if (!item) notFound();
  const links = [
    [item.audioUrl, "Listen", Headphones],
    [item.scoreUrl, "View Score", FileMusic],
    [item.externalUrl, "External Link", ExternalLink],
    [item.instagramUrl, "Instagram", ExternalLink],
  ] as const;
  return (
    <article><section className="section-space bg-[#f8f3eb]"><div className="container-shell"><Link href="/portfolio" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold"><ArrowLeft size={17} /> Back to portfolio</Link><div className="mt-9 grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end"><div><p className="label mb-5">{item.category}</p><h1 className="page-title max-w-[12ch]">{item.title}</h1></div><div><p className="body-large muted">{item.shortDescription}</p>{item.year ? <p className="mt-5 text-sm font-bold text-[#875a3f]">Composed {item.year}</p> : null}</div></div></div></section><section className="section-space"><div className="container-shell grid gap-12 lg:grid-cols-[1.15fr_.85fr]">{item.imageUrl ? <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]"><Image src={item.imageUrl} alt={`${item.title} artwork`} fill sizes="60vw" className="object-cover" /></div> : <div className="score-lines aspect-[4/3] rounded-[28px] bg-[#f3e9dd]" />}<div><h2 className="section-title">About the work</h2><p className="muted mt-6 whitespace-pre-line text-lg leading-8">{item.longDescription || item.shortDescription}</p><div className="mt-8 flex flex-wrap gap-3">{links.filter(([url]) => url).map(([url, label, Icon]) => <a key={label} href={url} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#c8906d] px-5 text-sm font-bold text-[#5f402d]"><Icon size={17} />{label}</a>)}</div></div></div></section></article>
  );
}

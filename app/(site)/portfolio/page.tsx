import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { SectionTitle } from "@/components/ui/section-title";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Portfolio | Mohammadreza Akbarmehr",
  description: "Compositions, teaching practice, notation work, publications, and awards by Mohammadreza Akbarmehr.",
};

export default async function PortfolioPage() {
  const [items, teaching, publications, awards] = await Promise.all([
    prisma.portfolioItem.findMany({ where: { isPublished: true }, orderBy: [{ isFeatured: "desc" }, { createdAt: "asc" }] }),
    prisma.teachingItem.findMany({ orderBy: [{ type: "asc" }, { order: "asc" }] }),
    prisma.publicationItem.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.award.findMany({ orderBy: { createdAt: "desc" } }),
  ]);
  const abilities = teaching.filter((item) => item.type === "ability");
  const experiences = teaching.filter((item) => item.type === "experience");
  return (
    <>
      <section className="section-space bg-[#211a16] text-white"><div className="container-shell"><p className="label !text-[#cfb177] mb-6">Portfolio</p><h1 className="page-title max-w-[11ch]">Works, practice, and scholarship.</h1><p className="body-large mt-8 max-w-2xl text-[#d3c8c0]">A selected record of compositions, teaching, notation, publications, and professional development.</p></div></section>
      <section className="section-space"><div className="container-shell"><SectionTitle label="Compositions" title="Selected musical works" /><div className="mt-12"><PortfolioGrid items={items} /></div></div></section>
      <section className="section-space bg-[#f8f3eb]"><div className="container-shell grid gap-14 lg:grid-cols-2"><div><SectionTitle label="Teaching" title="Abilities & approach" /><ul className="mt-8 divide-y divide-[#dbc9b8]">{abilities.map((item) => <li key={item.id} className="py-4">{item.title}</li>)}</ul></div><div><SectionTitle label="Experience" title="Teaching engagements" /><div className="mt-8 space-y-5">{experiences.map((item) => <article key={item.id} className="border-l-2 border-[#c8906d] pl-5"><h2 className="text-xl">{item.title}</h2><p className="mt-1 text-sm font-semibold text-[#875a3f]">{item.year}</p>{item.description ? <p className="muted mt-2">{item.description}</p> : null}</article>)}</div></div></div></section>
      {(publications.length || awards.length) ? <section className="section-space"><div className="container-shell grid gap-14 lg:grid-cols-2">{publications.length ? <div><SectionTitle label="Publications & notation" title="Written and editorial work" /><div className="mt-8 divide-y divide-[#e7d9ca]">{publications.map((item) => <article key={item.id} className="py-5"><h2 className="text-2xl">{item.title}</h2><p className="mt-1 text-sm text-[#875a3f]">{[item.author, item.publisher, item.year].filter(Boolean).join(" · ")}</p><p className="muted mt-2">{item.description}</p></article>)}</div></div> : null}{awards.length ? <div><SectionTitle label="Recognition" title="Awards" /><div className="mt-8 divide-y divide-[#e7d9ca]">{awards.map((item) => <article key={item.id} className="py-5"><div className="flex items-baseline justify-between gap-5"><h2 className="text-2xl">{item.title}</h2><span className="text-sm font-bold text-[#875a3f]">{item.year}</span></div><p className="muted mt-2">{item.description}</p></article>)}</div></div> : null}</div></section> : null}
    </>
  );
}

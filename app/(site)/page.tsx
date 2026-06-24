import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Music, PenTool } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { getSiteContent } from "@/lib/content";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const [content, featured, abilities] = await Promise.all([
    getSiteContent(),
    prisma.portfolioItem.findMany({ where: { isFeatured: true, isPublished: true }, orderBy: { updatedAt: "desc" }, take: 3 }),
    prisma.teachingItem.findMany({ where: { type: "ability" }, orderBy: { order: "asc" }, take: 4 }),
  ]);
  return (
    <>
      <section className="overflow-hidden bg-[#f8f3eb]">
        <div className="container-shell grid min-h-[calc(100dvh-80px)] items-center gap-10 py-12 lg:grid-cols-[.9fr_1.1fr] lg:py-16">
          <div className="relative z-10 py-6">
            <h1 className="font-display max-w-[9ch] text-balance text-[clamp(3rem,6.2vw,5.1rem)] leading-[.92]">{content.heroTitle}</h1>
            <p className="mt-7 font-display text-2xl text-[#9a6748] sm:text-3xl">{content.heroSubtitle}</p>
            <p className="body-large muted mt-7 max-w-xl">{content.heroIntro}</p>
            <div className="mt-9 flex flex-wrap gap-3"><Button href="/portfolio">View Portfolio</Button><Button href="/contact" variant="secondary">Contact Me</Button></div>
          </div>
          <div className="relative lg:ml-5 lg:-mr-[5vw]">
            <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full border border-[#cfb177]" aria-hidden="true" />
            <div className="paper-shadow relative aspect-[16/10] overflow-hidden rounded-[30px_0_0_30px] bg-black lg:aspect-[16/11]">
              <Image src="/images/mohammadreza-hero.jpg" alt="Mohammadreza Akbarmehr playing a grand piano" fill priority sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover object-center" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-space"><div className="container-shell"><div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end"><SectionTitle label="Selected works" title="Music shaped through structure, color, and inquiry." /><Link href="/portfolio" className="inline-flex min-h-12 items-center gap-2 self-start font-bold text-[#704c35]">Explore all work <ArrowRight size={18} /></Link></div><div className="mt-12"><PortfolioGrid items={featured} /></div></div></section>

      <section className="section-space bg-[#211a16] text-white">
        <div className="container-shell grid gap-14 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div className="mx-auto w-full max-w-md"><div className="relative aspect-[4/5] overflow-hidden rounded-[220px_220px_24px_24px]"><Image src="/images/mohammadreza-portrait.jpg" alt="Portrait of Mohammadreza Akbarmehr beside a grand piano" fill sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover object-top" /></div></div>
          <div><p className="label !text-[#cfb177]">About</p><h2 className="section-title mt-5 max-w-[12ch]">Between musical imagination and disciplined craft.</h2><p className="mt-7 max-w-2xl text-lg leading-8 text-[#d7ccc4]">{content.aboutBiography}</p><Button href="/about" variant="secondary" className="mt-8 !border-[#cfb177] !text-[#f8f3eb] hover:!bg-white/10">Read the Biography</Button></div>
        </div>
      </section>

      <section className="section-space score-lines bg-[#f8f3eb]"><div className="container-shell"><SectionTitle label="Practice & pedagogy" title="Composition, research, and teaching in conversation." text="A thoughtful practice spanning original work, music analysis, notation, and student-centred education." /><div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[#dfcdbc] bg-[#dfcdbc] md:grid-cols-3"><div className="bg-[#fffdf9] p-7"><Music className="text-[#a76f4e]" /><h3 className="mt-8 text-2xl">Composition</h3><p className="muted mt-3">Orchestral, chamber, vocal, piano, and ensemble music.</p></div><div className="bg-[#fffdf9] p-7"><BookOpen className="text-[#a76f4e]" /><h3 className="mt-8 text-2xl">Research</h3><p className="muted mt-3">Musical structure, analysis, pedagogy, and contemporary notation.</p></div><div className="bg-[#fffdf9] p-7"><PenTool className="text-[#a76f4e]" /><h3 className="mt-8 text-2xl">Education</h3><p className="muted mt-3">{abilities.map((item) => item.title).slice(0, 2).join(" and ")}.</p></div></div></div></section>

      <section className="section-space"><div className="container-shell rounded-[32px] bg-[#c8906d] px-7 py-14 text-center text-[#211a16] sm:px-12"><h2 className="section-title mx-auto max-w-[14ch]">Let’s begin a conversation about music.</h2><p className="mx-auto mt-5 max-w-xl text-lg">{content.contactText}</p><Button href="/contact" className="mt-8">Contact Me</Button></div></section>
    </>
  );
}

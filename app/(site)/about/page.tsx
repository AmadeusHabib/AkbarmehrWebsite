import type { Metadata } from "next";
import Image from "next/image";
import { SectionTitle } from "@/components/ui/section-title";
import { getSiteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "About | Mohammadreza Akbarmehr",
  description: "Biography, education, and musical training of composer and educator Mohammadreza Akbarmehr.",
};

export default async function AboutPage() {
  const content = await getSiteContent();
  const education = content.education.split("\n").filter(Boolean).map((row) => row.split("|"));
  const training = content.training.split("\n").filter(Boolean);
  return (
    <>
      <section className="section-space bg-[#f8f3eb]"><div className="container-shell grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-end"><div><p className="label mb-6">About</p><h1 className="page-title">A life in music, inquiry, and education.</h1></div><p className="body-large muted max-w-xl lg:pb-2">{content.aboutBiography}</p></div></section>
      <section className="section-space"><div className="container-shell grid gap-14 lg:grid-cols-[.75fr_1.25fr]"><div className="lg:sticky lg:top-24 lg:self-start"><div className="relative aspect-[3/4] overflow-hidden rounded-[200px_200px_22px_22px] bg-black"><Image src="/images/mohammadreza-portrait.jpg" alt="Mohammadreza Akbarmehr seated beside a grand piano" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-top" /></div></div><div><SectionTitle label="Education" title="Academic foundations" /><div className="mt-10 space-y-8">{education.map(([degree, school, year], index) => <article key={degree} className="grid gap-2 border-t border-[#e7d9ca] pt-6 sm:grid-cols-[60px_1fr_auto]"><span className="font-display text-3xl text-[#c8906d]">0{index + 1}</span><div><h2 className="text-2xl">{degree}</h2><p className="muted mt-1">{school}</p></div><p className="text-sm font-semibold text-[#765541]">{year}</p></article>)}</div><div className="mt-20"><SectionTitle label="Teachers & formative study" title="Learning across traditions" /><ul className="mt-10 divide-y divide-[#e7d9ca]">{training.map((item, index) => <li key={item} className="grid gap-3 py-5 sm:grid-cols-[52px_1fr]"><span className="font-display text-2xl text-[#c8906d]">{String(index + 1).padStart(2, "0")}</span><span>{item}</span></li>)}</ul></div></div></div></section>
    </>
  );
}

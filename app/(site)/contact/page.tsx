import type { Metadata } from "next";
import { Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { getSiteContent } from "@/lib/content";

export const metadata: Metadata = { title: "Contact | Mohammadreza Akbarmehr", description: "Contact Mohammadreza Akbarmehr for commissions, collaborations, research, or teaching enquiries." };

export default async function ContactPage() {
  const content = await getSiteContent();
  const info = [
    [Mail, "Email", content.email, `mailto:${content.email}`],
    [Phone, "Phone", content.phone, `tel:${content.phone.replace(/\s/g, "")}`],
    [Instagram, "Instagram", "@m.akbarmehr79", content.instagram],
    [Send, "Telegram", content.telegram, `https://t.me/${content.telegram.replace("@", "")}`],
    [MapPin, "Location", content.location, ""],
  ] as const;
  return <section className="section-space bg-[#f8f3eb]"><div className="container-shell"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="label mb-6">Contact</p><h1 className="page-title">Let’s talk about music.</h1><p className="body-large muted mt-8 max-w-lg">{content.contactText}</p><div className="mt-10 divide-y divide-[#ddcbbb]">{info.map(([Icon, label, value, href]) => <div key={label} className="flex items-start gap-4 py-4"><div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#ead5c4]"><Icon size={19} aria-hidden="true" /></div><div><p className="label !text-[.66rem]">{label}</p>{href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="mt-1 block break-all font-semibold">{value}</a> : <p className="mt-1 font-semibold">{value}</p>}</div></div>)}</div></div><ContactForm /></div></div></section>;
}

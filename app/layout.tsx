import type { Metadata } from "next";
import "@/app/globals.css";
import { getSiteContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return {
    title: { default: content.seoTitle, template: "%s" },
    description: content.seoDescription,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    openGraph: {
      type: "website",
      title: content.seoTitle,
      description: content.seoDescription,
      images: [{ url: "/images/mohammadreza-hero.jpg", width: 1280, height: 720, alt: "Mohammadreza Akbarmehr at the piano" }],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

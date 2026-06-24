import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { AdminHeader } from "@/components/admin/admin-header";
import { PortfolioForm } from "@/components/admin/portfolio-form";
import { prisma } from "@/lib/prisma";

export default async function EditPortfolioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await prisma.portfolioItem.findUnique({ where: { id: Number(id) } });
  if (!item) notFound();
  return <><AdminHeader title="Edit Portfolio Item" description={item.title} /><Link href="/admin/portfolio" className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold"><ArrowLeft size={16} /> Back to portfolio</Link><div className="rounded-2xl border border-[#e5d8cb] bg-white p-6"><PortfolioForm item={item} /></div></>;
}

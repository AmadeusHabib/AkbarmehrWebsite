import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { PortfolioForm } from "@/components/admin/portfolio-form";

export default function NewPortfolioPage() {
  return <><AdminHeader title="New Portfolio Item" description="Add a new composition or project to the archive." /><Link href="/admin/portfolio" className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold"><ArrowLeft size={16} /> Back to portfolio</Link><div className="rounded-2xl border border-[#e5d8cb] bg-white p-6"><PortfolioForm /></div></>;
}

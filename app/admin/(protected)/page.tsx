import Link from "next/link";
import { FileEdit, MailOpen, MessageSquare, Music2 } from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminDashboardCard } from "@/components/admin/dashboard-card";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const [portfolio, drafts, messages, unread] = await Promise.all([
    prisma.portfolioItem.count(),
    prisma.portfolioItem.count({ where: { isPublished: false } }),
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { isRead: false } }),
  ]);
  return <><AdminHeader title="Dashboard" description="A clear overview of your portfolio and incoming enquiries." /><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><AdminDashboardCard label="Portfolio items" value={portfolio} icon={Music2} /><AdminDashboardCard label="Draft portfolio items" value={drafts} icon={FileEdit} /><AdminDashboardCard label="Contact messages" value={messages} icon={MessageSquare} /><AdminDashboardCard label="Unread messages" value={unread} icon={MailOpen} /></div><section className="mt-8 rounded-2xl border border-[#e5d8cb] bg-white p-6"><h2 className="text-2xl">Quick actions</h2><div className="mt-5 flex flex-wrap gap-3"><Link href="/admin/portfolio/new" className="min-h-11 rounded-full bg-[#211a16] px-5 py-3 text-sm font-bold text-white">Add portfolio item</Link><Link href="/admin/content" className="min-h-11 rounded-full border border-[#cfb7a2] px-5 py-3 text-sm font-bold">Edit site content</Link><Link href="/admin/messages" className="min-h-11 rounded-full border border-[#cfb7a2] px-5 py-3 text-sm font-bold">Read messages</Link></div></section></>;
}

import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { DeleteButton } from "@/components/admin/delete-button";
import { EmptyState } from "@/components/admin/empty-state";
import { deletePortfolio } from "@/lib/actions";
import { prisma } from "@/lib/prisma";

export default async function AdminPortfolioPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [items, query] = await Promise.all([prisma.portfolioItem.findMany({ orderBy: { updatedAt: "desc" } }), searchParams]);
  return <><AdminHeader title="Portfolio" description="Create, publish, feature, and maintain composition entries." />{query.saved ? <p className="mb-5 rounded-xl bg-[#e7f3e9] px-4 py-3 text-sm text-[#386047]">Portfolio item saved.</p> : null}<Link href="/admin/portfolio/new" className="mb-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#211a16] px-5 text-sm font-bold text-white"><Plus size={17} /> New item</Link>{items.length ? <div className="overflow-hidden rounded-2xl border border-[#e5d8cb] bg-white"><table className="admin-table"><thead><tr><th>Title</th><th>Category</th><th>Status</th><th>Actions</th></tr></thead><tbody>{items.map((item) => <tr key={item.id}><td><p className="font-semibold">{item.title}</p><p className="muted text-xs">/{item.slug}</p></td><td className="text-sm">{item.category}</td><td><span className="text-xs font-bold text-[#76513b]">{item.isPublished ? "Published" : "Draft"}{item.isFeatured ? " · Featured" : ""}</span></td><td><div className="flex flex-wrap gap-1"><Link href={`/admin/portfolio/${item.id}/edit`} className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-bold hover:bg-[#f4e9df]"><Pencil size={15} /> Edit</Link><DeleteButton action={deletePortfolio.bind(null, item.id)} /></div></td></tr>)}</tbody></table></div> : <EmptyState title="No portfolio items" text="Create the first portfolio entry to begin." />}</>;
}

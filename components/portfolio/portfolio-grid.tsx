import type { PortfolioItem } from "@prisma/client";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";

export function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  if (!items.length) return <div className="rounded-2xl border border-dashed border-[#d8c7b6] p-10 text-center muted">No published work is available yet.</div>;
  return <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((item, index) => <PortfolioCard key={item.id} item={item} index={index} />)}</div>;
}

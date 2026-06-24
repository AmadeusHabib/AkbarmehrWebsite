import type { LucideIcon } from "lucide-react";

export function AdminDashboardCard({ label, value, icon: Icon }: { label: string; value: number; icon: LucideIcon }) {
  return <div className="rounded-2xl border border-[#e5d8cb] bg-white p-6"><div className="flex size-11 items-center justify-center rounded-full bg-[#f2e4d8] text-[#8c5d42]"><Icon size={20} /></div><p className="mt-7 text-4xl font-semibold tabular-nums">{value}</p><p className="muted mt-1 text-sm">{label}</p></div>;
}

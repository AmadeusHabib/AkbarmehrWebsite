import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { requireAuth } from "@/lib/auth";

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  await requireAuth();
  return <div className="min-h-dvh bg-[#f8f3eb]"><AdminSidebar /><main className="px-4 py-8 sm:px-7 lg:ml-72 lg:px-10 lg:py-10"><div className="mx-auto max-w-6xl">{children}</div></main></div>;
}

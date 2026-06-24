import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <><a href="#main-content" className="fixed left-4 top-[-100px] z-[100] rounded bg-white px-4 py-2 focus:top-4">Skip to content</a><Navbar /><main id="main-content">{children}</main><Footer /></>;
}

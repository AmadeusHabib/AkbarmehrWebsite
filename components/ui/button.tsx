import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button({ href, children, variant = "primary", className, type = "button", disabled }: Props) {
  const styles = cn(
    "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-[.82rem] font-bold tracking-[.08em] uppercase transition duration-200",
    variant === "primary" && "bg-[#211a16] text-white hover:bg-[#c8906d]",
    variant === "secondary" && "border border-[#c8906d] bg-transparent text-[#4c3324] hover:bg-[#f5e9df]",
    variant === "ghost" && "text-[#4c3324] hover:bg-[#f5e9df]",
    variant === "danger" && "border border-[#d8aaaa] text-[#8b3131] hover:bg-[#fff0f0]",
    disabled && "cursor-not-allowed opacity-50",
    className,
  );
  if (href) return <Link href={href} className={styles}>{children}</Link>;
  return <button type={type} disabled={disabled} className={styles}>{children}</button>;
}

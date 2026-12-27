import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Magnetic } from "./Magnetic";

type Props = { href: string; children: ReactNode; variant?: "primary" | "ghost"; external?: boolean; download?: boolean; className?: string; ariaLabel?: string };

export function Button({ href, children, variant = "primary", external, download, className, ariaLabel }: Props) {
  const cls = cn(
    "focus-ring group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[3px] px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300",
    variant === "primary"
      ? "bg-accent text-[#141210] shadow-[0_10px_40px_-12px_rgb(var(--accent)/0.6)] hover:bg-cyan"
      : "border border-accent/50 text-ink hover:border-accent hover:text-accent",
    className
  );
  const inner = <>{children}</>;
  const el = external || download
    ? <a href={href} className={cls} aria-label={ariaLabel} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(download ? { download: "" } : {})}>{inner}</a>
    : <Link href={href} className={cls} aria-label={ariaLabel}>{inner}</Link>;
  return <Magnetic>{el}</Magnetic>;
}

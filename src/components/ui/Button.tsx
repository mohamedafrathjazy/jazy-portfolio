import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Magnetic } from "./Magnetic";

type Props = { href: string; children: ReactNode; variant?: "primary" | "ghost"; external?: boolean; download?: boolean; className?: string; ariaLabel?: string };

export function Button({ href, children, variant = "primary", external, download, className, ariaLabel }: Props) {
  const cls = cn(
    "focus-ring group relative inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors",
    variant === "primary"
      ? "bg-accent text-white shadow-[0_8px_30px_-8px_rgb(var(--accent)/0.7)] hover:bg-accent/90"
      : "glass gradient-border text-ink hover:text-cyan",
    className
  );
  const inner = <>{children}</>;
  const el = external || download
    ? <a href={href} className={cls} aria-label={ariaLabel} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(download ? { download: "" } : {})}>{inner}</a>
    : <Link href={href} className={cls} aria-label={ariaLabel}>{inner}</Link>;
  return <Magnetic>{el}</Magnetic>;
}

import { ShieldCheck } from "lucide-react";

/** Principles, not alerts: a calm marquee of the security posture behind the work. */
const items = ["Zero Trust", "Verify explicitly", "Multifactor authentication", "Conditional Access", "Least privilege", "Defense in depth",
  "Encrypt in transit & at rest", "Continuous monitoring", "Assume breach", "Identity is the perimeter", "Backup & recovery", "ITIL® service management"];

export function SecurityTicker() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y hairline bg-surface/40 py-3" aria-label="Security principles">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent" />
      <ul className="flex w-max gap-10 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.22em] text-muted motion-safe:[animation:ticker_60s_linear_infinite]">
        {row.map((t, i) => (
          <li key={i} className="flex items-center gap-2.5" aria-hidden={i >= items.length}>
            <ShieldCheck size={13} className="text-cyan" /> {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

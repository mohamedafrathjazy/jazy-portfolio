"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Users, MonitorSmartphone, KeyRound, Fingerprint, FolderTree, ShieldHalf, Cloud, Boxes, Building2, Radar, DatabaseBackup, Info, MoveHorizontal,
} from "lucide-react";
import { infraLinks, infraNodes } from "@/data/infrastructure";
import { platforms } from "@/data/credentials";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<string, typeof Users> = {
  users: Users, endpoint: MonitorSmartphone, globalprotect: KeyRound, entra: Fingerprint, ad: FolderTree, paloalto: ShieldHalf,
  m365: Cloud, hyperv: Boxes, branches: Building2, siem: Radar, veeam: DatabaseBackup,
};
const groupColor: Record<string, string> = {
  identity: "var(--accent)", cloud: "var(--cyan)", security: "var(--accent)", compute: "var(--platinum)", edge: "var(--cyan)",
};
const W = 1000, H = 600;

export function Infrastructure() {
  const [sel, setSel] = useState("entra");
  const reduce = useReducedMotion();
  const byId = useMemo(() => Object.fromEntries(infraNodes.map((n) => [n.id, n])), []);
  const node = byId[sel];
  const related = new Set(infraLinks.filter(([a, b]) => a === sel || b === sel).flat());

  const paths = infraLinks.map(([a, b]) => {
    const A = byId[a], B = byId[b];
    const mx = (A.x + B.x) / 2;
    return { a, b, d: `M${A.x} ${A.y} C${mx} ${A.y}, ${mx} ${B.y}, ${B.x} ${B.y}` };
  });

  return (
    <section id="infrastructure" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-bg-2/60 to-transparent" />
      <div className="container">
        <SectionHeading eyebrow="03 — Infrastructure" title="How a secure enterprise fits together."
          lede="A conceptual architecture of the platforms I work with. Select any component to see its purpose and my experience with it." />

        <div className="mt-6 inline-flex items-start gap-2 rounded-xl border border-cyan/30 bg-cyan/5 px-4 py-2.5 text-xs text-muted">
          <Info size={14} className="mt-0.5 shrink-0 text-cyan" />
          <span><strong className="text-ink">Illustrative architecture.</strong> This is not an employer network diagram and contains no real topology, hostnames, addresses or configuration.</span>
        </div>

        <div className="mt-10 grid gap-8 xl:grid-cols-[1fr_340px]">
          <div className="glass scanlines relative overflow-hidden rounded-3xl">
            <p className="flex items-center gap-1.5 px-5 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted md:hidden"><MoveHorizontal size={12} /> Swipe to explore</p>
            <div className="overflow-x-auto overscroll-x-contain [scrollbar-width:thin]">
              <div className="relative min-w-[760px] p-4 sm:p-6">
                <div className="tech-grid absolute inset-0 opacity-60" aria-hidden />
                <div className="relative" style={{ aspectRatio: `${W}/${H}` }}>
                  <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
                    <defs>
                      <linearGradient id="flow" x1="0" x2="1"><stop offset="0" stopColor="rgb(var(--accent))" /><stop offset="1" stopColor="rgb(var(--cyan))" /></linearGradient>
                    </defs>
                    {/* zones */}
                    {[{ x: 30, l: "Access edge" }, { x: 380, l: "Identity & control" }, { x: 640, l: "Services" }, { x: 850, l: "Visibility" }].map((z) => (
                      <text key={z.l} x={z.x} y={22} className="fill-muted font-mono text-[13px] uppercase tracking-[0.2em]" opacity="0.7">{z.l}</text>
                    ))}
                    {paths.map((p, i) => {
                      const hot = p.a === sel || p.b === sel;
                      return (
                        <g key={i}>
                          <path d={p.d} fill="none" stroke="rgb(var(--line))" strokeOpacity={hot ? 0.25 : 0.12} strokeWidth="2" />
                          <path d={p.d} fill="none" stroke="url(#flow)" strokeWidth={hot ? 2.4 : 1.4} strokeOpacity={hot ? 1 : 0.4}
                            strokeDasharray="6 10" className={reduce ? "" : "animate-dash"} style={{ animationDuration: hot ? "0.9s" : "2.4s" }} />
                          {!reduce && hot && (
                            <circle r="5" fill="rgb(var(--cyan))">
                              <animateMotion dur="1.8s" repeatCount="indefinite" path={p.d} />
                            </circle>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                  {infraNodes.map((n) => {
                    const I = icons[n.id]; const on = n.id === sel; const near = related.has(n.id);
                    return (
                      <button key={n.id} type="button" onClick={() => setSel(n.id)} onMouseEnter={() => setSel(n.id)}
                        aria-pressed={on} aria-controls="infra-panel"
                        className="focus-ring absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 rounded-2xl p-1"
                        style={{ left: `${(n.x / W) * 100}%`, top: `${(n.y / H) * 100}%` }}>
                        <span className={`grid h-12 w-12 place-items-center rounded-2xl border transition-all duration-300 ${on ? "scale-110 border-cyan bg-cyan/15 shadow-[0_0_32px_rgb(var(--cyan)/0.5)]" : near ? "glass border-accent/50" : "glass"}`}
                          style={{ color: `rgb(${groupColor[n.group]})` }}>
                          <I size={20} />
                        </span>
                        <span className={`whitespace-nowrap rounded-md px-1.5 text-[11px] font-medium ${on ? "bg-bg/80 text-ink" : "text-muted"}`}>{n.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <aside id="infra-panel" aria-live="polite" className="hud glass gradient-border rounded-3xl p-6">
            <AnimatePresence mode="wait">
              <motion.div key={node.id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.3 }}>
                <p className="eyebrow">Component</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{node.label}</h3>
                <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-ink">Purpose</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{node.purpose}</p>
                <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-ink">My experience</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{node.experience}</p>
                <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-ink">Connected to</h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {[...related].filter((r) => r !== sel).map((r) => (
                    <li key={r}><button className="chip focus-ring hover:text-ink" onClick={() => setSel(r)}>{byId[r].label}</button></li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Platforms featured</p>
          {platforms.map((p) => (
            <span key={p.name} className="relative h-12 w-28 overflow-hidden rounded-xl bg-white px-2 ring-1 ring-black/5">
              <Image src={p.logo} alt={p.name} fill sizes="112px" className="object-contain p-1.5" />
            </span>
          ))}
          <span className="chip">Microsoft Entra ID</span><span className="chip">Microsoft 365</span><span className="chip">Hyper-V</span><span className="chip">Veeam</span>
        </div>
      </div>
    </section>
  );
}

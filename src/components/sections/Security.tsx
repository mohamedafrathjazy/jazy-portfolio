"use client";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { BadgeCheck, Fingerprint, Smartphone, SlidersHorizontal, KeyRound, Radar, Globe2, Layers, Check, Loader2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const sequence = [
  { icon: Fingerprint, t: "Identity verification", d: "Who is signing in — a known, managed identity" },
  { icon: Smartphone, t: "Multifactor authentication", d: "Something you know, plus something you have" },
  { icon: SlidersHorizontal, t: "Conditional Access", d: "Device, location, app and risk evaluated" },
  { icon: KeyRound, t: "Least privilege", d: "Only the access the role requires" },
  { icon: Globe2, t: "Secure remote connectivity", d: "Encrypted tunnel, policy enforced at the firewall" },
  { icon: Radar, t: "Threat monitoring", d: "Session activity logged and correlated" },
];

const layers = [
  { name: "Monitoring", d: "SIEM correlation across every layer below." },
  { name: "Data", d: "Backup, recovery and access to information." },
  { name: "Applications", d: "Microsoft 365 and business systems with scoped permissions." },
  { name: "Network", d: "Next-generation firewalls, segmentation and secure remote access." },
  { name: "Endpoint", d: "Managed, patched and protected devices." },
  { name: "Identity", d: "MFA, Conditional Access and least-privilege roles at the core." },
];

function AccessSequence() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-100px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? sequence.length : 0);
  useEffect(() => {
    if (reduce) { setStep(sequence.length); return; }
    if (!inView) return;
    const t = setTimeout(() => setStep((s) => (s >= sequence.length + 2 ? 0 : s + 1)), step >= sequence.length ? 2200 : 900);
    return () => clearTimeout(t);
  }, [inView, step, reduce]);
  const granted = step >= sequence.length;

  return (
    <div ref={ref} className="hud glass gradient-border rounded-3xl p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <p className="eyebrow">Access verification sequence</p>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Conceptual</span>
      </div>
      <ol className="mt-6 space-y-2.5">
        {sequence.map((s, i) => {
          const done = i < step, active = i === step && !granted;
          return (
            <li key={s.t} className={`flex items-center gap-4 rounded-2xl border p-3.5 transition-all duration-500 ${done ? "border-accent/30 bg-accent/[0.06]" : active ? "border-cyan/50 bg-cyan/[0.06]" : "hairline opacity-50"}`}>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${done ? "bg-accent/15 text-accent" : "bg-surface/60 text-muted"}`}><s.icon size={18} /></span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-ink">{s.t}</p>
                <p className="text-xs text-muted">{s.d}</p>
              </div>
              <span className="w-6 text-cyan" aria-hidden>{done ? <Check size={18} /> : active ? <Loader2 size={16} className="animate-spin" /> : null}</span>
            </li>
          );
        })}
      </ol>
      <motion.div animate={{ opacity: granted ? 1 : 0.35 }} className="mt-5 flex items-center gap-3 rounded-2xl border border-cyan/40 bg-cyan/[0.07] px-4 py-3">
        <BadgeCheck size={20} className="text-cyan" />
        <p className="text-sm text-ink">{granted ? "Access granted — verified explicitly, scoped to role, monitored continuously." : "Evaluating…"}</p>
      </motion.div>
    </div>
  );
}

function DefenseInDepth() {
  const [hover, setHover] = useState(5);
  const reduce = useReducedMotion();
  return (
    <div className="glass rounded-3xl p-6 sm:p-8">
      <p className="eyebrow">Defense in depth</p>
      <div className="mt-6 grid items-center gap-6 sm:grid-cols-[1fr_1fr] xl:grid-cols-1 2xl:grid-cols-[1fr_1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-[280px]">
          {layers.map((l, i) => {
            const inset = i * 8.3;
            const on = hover === i;
            return (
              <button key={l.name} type="button" onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onClick={() => setHover(i)}
                aria-label={`${l.name} layer`} aria-pressed={on}
                className={`focus-ring absolute rounded-full border transition-all duration-300 ${on ? "border-cyan bg-cyan/[0.08] shadow-[0_0_30px_rgb(var(--cyan)/0.25)]" : "border-accent/25 hover:border-accent/60"}`}
                style={{ inset: `${inset}%` }} />
            );
          })}
          <motion.div className="pointer-events-none absolute inset-[42%] grid place-items-center rounded-full bg-accent text-white shadow-[0_0_40px_rgb(var(--accent)/0.6)]"
            animate={reduce ? {} : { scale: [1, 1.06, 1] }} transition={{ duration: 3, repeat: Infinity }}>
            <Layers size={18} />
          </motion.div>
        </div>
        <ul className="space-y-1.5">
          {layers.map((l, i) => (
            <li key={l.name}>
              <button type="button" onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onClick={() => setHover(i)}
                className={`focus-ring w-full rounded-xl px-3 py-2 text-left transition-colors ${hover === i ? "bg-cyan/[0.08]" : ""}`}>
                <span className={`text-sm font-medium ${hover === i ? "text-cyan" : "text-ink"}`}>{l.name}</span>
                {hover === i && <span className="mt-0.5 block text-xs text-muted">{l.d}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Security() {
  return (
    <section id="security" className="relative py-24 sm:py-32">
      <div className="container">
        <SectionHeading eyebrow="05 — Security" title="Never trust by default. Verify, then verify again."
          lede="Security is a sequence of deliberate decisions — not a single product. This is how I think about protecting people, devices and data." />
        <div className="mt-14 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Reveal><AccessSequence /></Reveal>
          <Reveal delay={0.1}><DefenseInDepth /></Reveal>
        </div>
      </div>
    </section>
  );
}

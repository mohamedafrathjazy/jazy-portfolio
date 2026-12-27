"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ExternalLink, GraduationCap, ShieldCheck, Compass, Users, ServerCog } from "lucide-react";
import { credentials, education } from "@/data/credentials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";

const tabs = [
  { id: "earned", label: "Earned certifications", icon: ShieldCheck },
  { id: "membership", label: "Memberships & candidacy", icon: Users },
  { id: "roadmap", label: "Learning roadmap", icon: Compass },
] as const;

export function Credentials() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("earned");
  const list = credentials.filter((c) => c.category === tab && c.visible !== false);
  return (
    <section id="credentials" className="relative py-24 sm:py-32">
      <div className="container">
        <SectionHeading eyebrow="07 — Credentials" title="Verified learning. Deliberate growth."
          lede="Earned certifications are kept separate from memberships and future goals — so every claim here is exactly what it says." />

        <div role="tablist" aria-label="Credential categories" className="glass mt-10 inline-flex flex-wrap gap-1 rounded-2xl p-1.5">
          {tabs.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} aria-controls={`panel-${t.id}`} id={`tab-${t.id}`} onClick={() => setTab(t.id)}
              className={`focus-ring relative flex min-h-[40px] items-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors ${tab === t.id ? "text-white" : "text-muted hover:text-ink"}`}>
              {tab === t.id && <motion.span layoutId="cred-tab" className="absolute inset-0 rounded-xl bg-accent" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
              <t.icon size={15} className="relative" /><span className="relative">{t.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.ul key={tab} id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`}
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            initial="h" animate="s" exit="h" variants={{ s: { transition: { staggerChildren: 0.07 } }, h: {} }}>
            {list.map((c) => (
              <motion.li key={c.id} variants={{ h: { opacity: 0, y: 18 }, s: { opacity: 1, y: 0 } }} transition={{ duration: 0.45 }}>
                <TiltCard className="rounded-3xl">
                  <article className="glass flex h-full flex-col rounded-3xl p-6">
                    <div className="flex items-start gap-4">
                      {c.badge ? (
                        <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-black/5" style={{ transform: "translateZ(30px)" }}>
                          <Image src={c.badge} alt={`${c.name} badge`} fill sizes="80px" className="object-contain p-1.5" />
                        </span>
                      ) : (
                        c.category === "earned"
                          ? <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-cyan/40 bg-cyan/10 text-cyan"><ServerCog size={30} /></span>
                          : <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-dashed border-accent/50 text-accent"><Compass size={26} /></span>
                      )}
                      <div className="min-w-0">
                        <p className="text-xs text-muted">{c.issuer}{c.code ? ` · ${c.code}` : ""}</p>
                        <h3 className="mt-1 font-display text-base font-semibold leading-snug text-ink">{c.name}</h3>
                        <span className={`mt-2 inline-block rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${c.category === "earned" ? "bg-cyan/15 text-cyan" : c.category === "membership" ? "bg-accent/15 text-accent" : "bg-platinum/15 text-platinum"}`}>
                          {c.category === "earned" ? "Certified" : c.category === "membership" ? (c.name.includes("Candidate") ? "Candidate" : "Member") : "Planned"}
                        </span>
                      </div>
                    </div>
                    <p className="mt-5 flex-1 text-sm leading-relaxed text-muted">{c.detail}</p>
                    <a href={c.verifyUrl || c.issuerUrl} target="_blank" rel="noopener noreferrer"
                      className="focus-ring mt-5 inline-flex items-center gap-1.5 self-start rounded-lg text-sm font-medium text-accent hover:text-cyan">
                      {c.verifyUrl ? "Verify credential" : "About this credential"} <ExternalLink size={14} />
                    </a>
                  </article>
                </TiltCard>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {education.map((e) => (
            <div key={e.name} className="glass flex items-start gap-4 rounded-3xl p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent"><GraduationCap size={22} /></span>
              <div>
                <p className="eyebrow">Education · {e.status}</p>
                <h3 className="mt-1.5 font-display font-semibold text-ink">{e.name}</h3>
                <p className="text-sm text-muted">{e.place}</p>
                <p className="mt-2 text-sm text-muted">{e.detail}</p>
              </div>
            </div>
          ))}
          <div className="glass flex items-start gap-4 rounded-3xl p-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-cyan/15 text-cyan"><Compass size={22} /></span>
            <div>
              <p className="eyebrow">Development roadmap</p>
              <ol className="mt-2 space-y-1.5 text-sm text-muted">
                <li><span className="text-ink">Now —</span> SC-300 · AZ-802 · ITIL® 5 Foundation complete</li>
                <li><span className="text-ink">Next —</span> MS-102 Microsoft 365 Administrator Expert</li>
                <li><span className="text-ink">Then —</span> ISC2 certification pathway</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

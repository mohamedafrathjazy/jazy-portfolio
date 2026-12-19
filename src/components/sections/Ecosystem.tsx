"use client";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useState } from "react";
import { Award, CheckCircle2, Cpu } from "lucide-react";
import { domains, profile } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Monogram } from "@/components/Monogram";

const BASE_TILT = 54;

export function Ecosystem() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [BASE_TILT + 8, BASE_TILT - 8]), { stiffness: 80, damping: 18 });
  const rz = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 80, damping: 18 });
  const stageT = useTransform([rx, rz], ([x, z]) => `rotateX(${x}deg) rotateZ(${z}deg)`);
  const billboard = useTransform([rx, rz], ([x, z]) => `translate(-50%, -50%) rotateZ(${-(z as number)}deg) rotateX(${-(x as number)}deg)`);
  const d = domains[active];

  const pos = domains.map((_, i) => {
    const a = (i / domains.length) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + Math.cos(a) * 40, y: 50 + Math.sin(a) * 40 };
  });

  return (
    <section id="ecosystem" className="relative py-24 sm:py-32">
      <div className="container">
        <SectionHeading eyebrow="02 — Technology ecosystem" title="Six disciplines. One connected practice."
          lede="Enterprise technology doesn’t live in silos. Select a domain to see the technologies I work with, the experience behind it and the credentials that support it." />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          {/* 3D stage */}
          <div className="relative mx-auto aspect-square w-full max-w-[560px] select-none"
            style={{ perspective: 1300 }}
            onPointerMove={(e) => {
              if (reduce || e.pointerType !== "mouse") return;
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onPointerLeave={() => { mx.set(0); my.set(0); }}>
            <motion.div className="absolute inset-0" style={{ transform: reduce ? `rotateX(${BASE_TILT}deg)` : stageT, transformStyle: "preserve-3d" }}>
              {/* orbit rings */}
              <div className="absolute inset-[10%] rounded-full border border-accent/25" />
              <div className="absolute inset-[22%] rounded-full border border-dashed border-cyan/25 [animation:spin_60s_linear_infinite]" />
              <div className="absolute inset-[34%] rounded-full border border-platinum/15" />
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgb(var(--accent)/0.18),transparent_60%)]" />
              {/* connections & packets */}
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
                {pos.map((p, i) => {
                  const on = i === active;
                  const path = `M50 50 L${p.x} ${p.y}`;
                  return (
                    <g key={i}>
                      <path d={path} stroke={on ? "rgb(var(--cyan))" : "rgb(var(--accent))"} strokeOpacity={on ? 0.95 : 0.3} strokeWidth={on ? 0.6 : 0.3} />
                      {!reduce && [0, 1].map((k) => (
                        <circle key={k} r={on ? 0.9 : 0.55} fill={on ? "rgb(var(--cyan))" : "rgb(var(--accent))"}>
                          <animateMotion dur={on ? "1.4s" : "3.2s"} begin={`${k * (on ? 0.7 : 1.6)}s`} repeatCount="indefinite" path={i % 2 ? path : `M${p.x} ${p.y} L50 50`} />
                        </circle>
                      ))}
                    </g>
                  );
                })}
                {/* ring links between neighbours */}
                <polygon points={pos.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="rgb(var(--line))" strokeOpacity="0.12" strokeWidth="0.25" />
              </svg>
              {/* centre identity */}
              <motion.div className="absolute left-1/2 top-1/2" style={{ transform: reduce ? `translate(-50%,-50%) rotateX(-${BASE_TILT}deg)` : billboard }}>
                <div className="gradient-border glass grid h-24 w-24 place-items-center rounded-full sm:h-32 sm:w-32">
                  <div className="text-center">
                    <Monogram size={40} className="mx-auto" />
                    <p className="mt-1 font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-ink sm:text-xs">{profile.name.split(" ")[0]}</p>
                  </div>
                </div>
              </motion.div>
              {/* domain nodes */}
              {domains.map((dm, i) => {
                const on = i === active;
                return (
                  <motion.div key={dm.id} className="absolute" style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%`, transform: reduce ? `translate(-50%,-50%) rotateX(-${BASE_TILT}deg)` : billboard }}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                      aria-pressed={on} aria-controls="domain-panel"
                      className={`focus-ring group flex w-[84px] flex-col items-center gap-1.5 rounded-2xl p-2 text-center transition-all duration-300 sm:w-[108px] ${on ? "scale-110" : "opacity-85 hover:opacity-100"}`}>
                      <span className={`grid h-11 w-11 place-items-center rounded-xl border transition-all duration-300 sm:h-14 sm:w-14 ${on ? "border-cyan bg-cyan/15 text-cyan shadow-[0_0_30px_rgb(var(--cyan)/0.45)]" : "glass text-accent"}`}>
                        <Icon name={dm.icon} size={22} />
                      </span>
                      <span className={`text-[10.5px] font-medium leading-tight sm:text-xs ${on ? "text-ink" : "text-muted"}`}>{dm.short}</span>
                    </button>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* detail panel */}
          <div id="domain-panel" aria-live="polite" className="glass gradient-border min-h-[420px] rounded-3xl p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={d.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent"><Icon name={d.icon} size={20} /></span>
                  <div>
                    <p className="eyebrow">Domain {String(active + 1).padStart(2, "0")} / 06</p>
                    <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">{d.name}</h3>
                  </div>
                </div>
                <p className="mt-5 text-muted">{d.summary}</p>
                <h4 className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink"><Cpu size={14} className="text-cyan" /> Technologies</h4>
                <ul className="mt-3 flex flex-wrap gap-2">{d.technologies.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                <h4 className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink"><CheckCircle2 size={14} className="text-cyan" /> Practical experience</h4>
                <ul className="mt-3 space-y-2 text-sm text-muted">{d.experience.map((x) => <li key={x} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{x}</li>)}</ul>
                {d.credentials.length > 0 && <>
                  <h4 className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink"><Award size={14} className="text-cyan" /> Credentials</h4>
                  <ul className="mt-3 space-y-1.5 text-sm text-ink">{d.credentials.map((c) => <li key={c}>{c}</li>)}</ul>
                </>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

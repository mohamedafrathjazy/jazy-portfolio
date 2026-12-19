"use client";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Animated, auto-advancing workflow. Pauses on interaction, keyboard accessible. */
export function WorkflowStepper({ steps, label }: { steps: { label: string; detail: string }[]; label: string }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const auto = playing && inView && !reduce;

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setI((v) => (v + 1) % steps.length), 3200);
    return () => clearTimeout(t);
  }, [auto, i, steps.length]);

  return (
    <div ref={ref} role="group" aria-label={label}>
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">Illustrative workflow</p>
        {!reduce && (
          <button onClick={() => setPlaying((p) => !p)} className="focus-ring chip min-h-[32px] hover:text-ink" aria-label={playing ? "Pause workflow animation" : "Play workflow animation"}>
            {playing ? <Pause size={12} /> : <Play size={12} />} {playing ? "Pause" : "Play"}
          </button>
        )}
      </div>
      <ol className="relative mt-6 grid grid-cols-1 gap-3 sm:grid-cols-5 sm:gap-0">
        {/* track */}
        <div aria-hidden className="absolute left-[22px] top-0 h-full w-px bg-line/15 sm:left-[10%] sm:right-[10%] sm:top-[22px] sm:h-px sm:w-auto" />
        <motion.div aria-hidden className="absolute left-[22px] top-0 w-px origin-top bg-gradient-to-b from-accent to-cyan sm:hidden"
          animate={{ height: `${(i / (steps.length - 1)) * 100}%` }} transition={{ duration: 0.6 }} />
        <motion.div aria-hidden className="absolute top-[22px] hidden h-px origin-left bg-gradient-to-r from-accent to-cyan sm:left-[10%] sm:block"
          animate={{ width: `${(i / (steps.length - 1)) * 80}%` }} transition={{ duration: 0.6 }} />
        {steps.map((s, k) => {
          const done = k < i, on = k === i;
          return (
            <li key={s.label} className="relative">
              <button type="button" onClick={() => { setI(k); setPlaying(false); }} aria-current={on ? "step" : undefined}
                className="focus-ring flex w-full items-center gap-4 rounded-xl text-left sm:flex-col sm:gap-3 sm:text-center">
                <span className={`relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border font-mono text-xs transition-all duration-500 ${on ? "border-cyan bg-cyan text-bg shadow-[0_0_28px_rgb(var(--cyan)/0.6)]" : done ? "border-accent bg-accent/20 text-accent" : "glass text-muted"}`}>
                  {String(k + 1).padStart(2, "0")}
                  {on && !reduce && <motion.span className="absolute inset-0 rounded-full border border-cyan" initial={{ scale: 1, opacity: 0.8 }} animate={{ scale: 1.7, opacity: 0 }} transition={{ duration: 1.4, repeat: Infinity }} />}
                </span>
                <span className={`text-sm font-medium transition-colors ${on ? "text-ink" : "text-muted"}`}>{s.label}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-6 min-h-[72px] rounded-2xl border hairline bg-surface/40 p-5" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className="text-sm leading-relaxed text-muted">
            <span className="font-semibold text-ink">{steps[i].label}. </span>{steps[i].detail}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

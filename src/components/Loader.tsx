"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const steps = ["Initializing infrastructure", "Establishing secure connections", "Loading professional identity"];
const KEY = "maj-intro-seen";

/** Cinematic intro — plays once per browser session, skippable, shortened for reduced motion. */
export function Loader() {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(-1);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    if (seen) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setShow(true);
    document.documentElement.style.overflow = "hidden";
    const per = reduced ? 250 : 650;
    const timers = steps.map((_, i) => setTimeout(() => setStep(i), 500 + i * per));
    timers.push(setTimeout(() => finish(), 500 + steps.length * per + (reduced ? 200 : 700)));
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" || e.key === "Enter") finish(); };
    window.addEventListener("keydown", onKey);
    return () => { timers.forEach(clearTimeout); window.removeEventListener("keydown", onKey); };
  }, []);

  function finish() {
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    document.documentElement.style.overflow = "";
    setShow(false);
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] grid place-items-center bg-[#05070c] text-[#e6ecf7]"
          exit={{ opacity: 0, filter: "blur(8px)", scale: 1.02 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
        >
          <div className="tech-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(circle_at_center,black,transparent_65%)]" />
          <div className="absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.28),transparent_65%)] blur-2xl" />
          <div className="relative flex flex-col items-center px-6">
            <h1 className="text-center font-display text-[clamp(2rem,7vw,4.5rem)] font-semibold leading-[1.05] tracking-tight">
              {["Mohamed", "Afrath", "Jazy"].map((w, i) => (
                <span key={w} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                  <motion.span className="inline-block bg-gradient-to-r from-[#e6ecf7] via-[#60a5fa] to-[#22d3ee] bg-clip-text text-transparent"
                    initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.15 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}>
                    {w}&nbsp;
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.div className="mt-5 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" initial={{ width: 0 }} animate={{ width: "min(420px,70vw)" }} transition={{ delay: 0.6, duration: 1.1 }} />
            <motion.p initial={{ opacity: 0, letterSpacing: "0.6em" }} animate={{ opacity: 1, letterSpacing: "0.32em" }} transition={{ delay: 0.7, duration: 1 }}
              className="mt-5 text-center font-mono text-[11px] uppercase text-[#9fb0cc]">
              IT Administrator · Enterprise Technology
            </motion.p>
            <ul className="mt-10 w-[min(320px,80vw)] space-y-2.5 font-mono text-[11px] tracking-wider">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-3 transition-opacity duration-500" style={{ opacity: step >= i ? 1 : 0.18 }}>
                  <span className={`h-1.5 w-1.5 rounded-full ${step > i ? "bg-cyan-400" : step === i ? "animate-pulse bg-blue-400" : "bg-slate-600"}`} />
                  <span className="flex-1 text-[#9fb0cc]">{s}</span>
                  <span className="text-cyan-400">{step > i ? "OK" : step === i ? "…" : ""}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 h-px w-[min(320px,80vw)] overflow-hidden bg-white/10">
              <motion.div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400" initial={{ width: "0%" }} animate={{ width: `${((step + 1) / steps.length) * 100}%` }} transition={{ duration: 0.6 }} />
            </div>
          </div>
          <button onClick={finish} className="focus-ring absolute bottom-8 right-8 min-h-[44px] rounded-full border border-white/15 px-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9fb0cc] hover:text-white">
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

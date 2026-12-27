"use client";
import { Linkedin } from "@/components/ui/LinkedinIcon";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Download, MapPin, Cloud, Fingerprint, ShieldCheck, Server, Laptop, AppWindow } from "lucide-react";
import { profile, specialties } from "@/data/site";
import { Backdrop } from "@/components/three/Backdrop";
import { Button } from "@/components/ui/Button";

const floaters = [
  { icon: Fingerprint, label: "Identity", cls: "left-[-8%] top-[14%]", depth: 22 },
  { icon: Cloud, label: "Cloud", cls: "right-[-10%] top-[8%]", depth: 30 },
  { icon: ShieldCheck, label: "Firewall", cls: "right-[-12%] top-[40%]", depth: 18 },
  { icon: Server, label: "Servers", cls: "left-[-12%] top-[44%]", depth: 26 },
  { icon: Laptop, label: "Endpoints", cls: "left-[-14%] bottom-[24%]", depth: 14 },
  { icon: AppWindow, label: "Business apps", cls: "right-[-14%] bottom-[26%]", depth: 20 },
];

function RotatingSpecialty() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % specialties.length), reduce ? 4200 : 2600);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <span className="relative block h-[1.5em] overflow-hidden" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={specialties[i]}
          className="absolute left-0 whitespace-nowrap font-semibold"
          initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-gradient">{specialties[i]}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 }), sy = useSpring(my, { stiffness: 60, damping: 20 });
  const portraitX = useTransform(sx, (v) => v * -10), portraitY = useTransform(sy, (v) => v * -10);

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const on = (e: PointerEvent) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, [reduce, mx, my]);

  const fade = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] as const } });

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 lg:pt-24">
      {/* Layered background */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_70%_20%,rgb(var(--accent)/0.18),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgb(var(--cyan)/0.10),transparent_50%)]" />
      <div className="tech-grid absolute inset-0 -z-20 animate-grid-pan [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="hex-grid absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_75%_45%,black_10%,transparent_55%)]" />
      <div className="absolute inset-0 -z-10"><Backdrop /></div>
      {/* light trails */}
      {!reduce && [18, 46, 74].map((top, i) => (
        <motion.span key={top} aria-hidden className="absolute -z-10 h-px w-1/3 bg-gradient-to-r from-transparent via-cyan/70 to-transparent"
          style={{ top: `${top}%` }} initial={{ x: "-40vw", opacity: 0 }} animate={{ x: "140vw", opacity: [0, 1, 0] }}
          transition={{ duration: 6 + i * 2, repeat: Infinity, delay: i * 2.4, ease: "easeInOut" }} />
      ))}

      <div className="container grid items-center gap-14 lg:grid-cols-[1.4fr_0.6fr] xl:grid-cols-[1.3fr_0.7fr]">
        <div>
          <motion.p {...fade(0.1)} className="eyebrow flex items-center gap-2">
            <span className="h-px w-8 bg-cyan" /> {profile.title} · {profile.location}
          </motion.p>
          <h1 className="mt-6 font-display text-[clamp(2.3rem,6.4vw,3.6rem)] xl:text-[4rem] font-semibold leading-[1.02] tracking-tight">
            {profile.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span className={`block ${i === 1 ? "text-gradient" : "text-ink"}`}
                  initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p {...fade(0.5)} className="mt-7 text-xl sm:text-2xl">
            <span className="block text-base text-muted/80">Specialising in</span><RotatingSpecialty />
          </motion.p>
          <motion.p {...fade(0.6)} className="mt-5 max-w-xl leading-relaxed text-muted">{profile.summary}</motion.p>
          <motion.div {...fade(0.7)} className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/#projects">Explore my work <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" /></Button>
            {profile.cvPath && <Button href={profile.cvPath} variant="ghost" download ariaLabel="Download CV (PDF)"><Download size={16} /> Download CV</Button>}
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 text-sm font-medium text-muted hover:text-ink">
              <Linkedin size={16} /> LinkedIn
            </a>
          </motion.div>
          <motion.div {...fade(0.8)} className="mt-10 flex flex-wrap items-center gap-2">
            <span className="chip"><MapPin size={12} /> {profile.location} · from {profile.origin}</span>
            <span className="chip">SC-300 Certified</span>
            <span className="chip">AZ-802 Certified</span>
            <span className="chip">ITIL® 5 Foundation</span>
            <span className="chip">ISACA Member</span>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[360px] lg:max-w-[340px] xl:max-w-[400px]">
          <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(circle,rgb(var(--accent)/0.35),transparent_65%)] blur-2xl" />
          {/* security radar rings */}
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[130%] -translate-x-1/2 -translate-y-1/2">
            <div className="absolute inset-0 rounded-full border border-cyan/15" />
            <div className="absolute inset-[9%] rounded-full border border-dashed border-accent/25 motion-safe:[animation:radar_40s_linear_infinite]" />
            <div className="absolute inset-0 rounded-full motion-safe:[animation:radar_7s_linear_infinite] [background:conic-gradient(from_0deg,transparent_0_82%,rgb(var(--cyan)/0.22)_96%,transparent_100%)] [mask-image:radial-gradient(circle,transparent_44%,black_45%,black_70%,transparent_71%)]" />
          </div>
          <motion.div style={{ x: portraitX, y: portraitY }} className="gradient-border hud relative rounded-[28px] p-2 glass">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-bg-2">
              <Image src={profile.photo} alt="Mohamed Afrath Jazy in a black suit and glasses" fill priority sizes="(max-width: 1024px) 380px, 420px" className="object-cover" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
              {/* one-time identity scan sweep (overlay only — the photo itself is untouched) */}
              {!reduce && (
                <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                  <div className="h-16 w-full bg-gradient-to-b from-transparent via-cyan-300/25 to-transparent [animation:scan-sweep_2.4s_ease-in-out_1.2s_1_both]">
                    <div className="mt-8 h-px w-full bg-cyan-300/80 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
                  </div>
                </div>
              )}
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduce ? 0 : 3.4, duration: 0.6 }}
                className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-cyan-300/40 bg-black/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-200 backdrop-blur-md">
                <ShieldCheck size={12} /> Identity verified · MFA
              </motion.div>
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/15 bg-black/35 px-4 py-3 text-white backdrop-blur-md">
                <div>
                  <p className="font-display text-sm font-semibold">{profile.name}</p>
                  <p className="text-[11px] text-white/70">{profile.title} · {profile.location}</p>
                </div>
                <span className="relative flex h-2.5 w-2.5" aria-label="Available"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" /></span>
              </div>
            </div>
          </motion.div>
          {/* floating technology elements */}
          {floaters.map((f, i) => (
            <Floater key={f.label} {...f} sx={sx} sy={sy} index={i} />
          ))}
        </motion.div>
      </div>

      <a href="#stats" className="focus-ring absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted md:flex">
        Scroll
        <span className="h-10 w-px overflow-hidden bg-line/20"><motion.span className="block h-4 w-px bg-cyan" animate={reduce ? {} : { y: [-16, 40] }} transition={{ duration: 1.8, repeat: Infinity }} /></span>
      </a>
    </section>
  );
}

function Floater({ icon: I, label, cls, depth, sx, sy, index }: { icon: typeof Cloud; label: string; cls: string; depth: number; sx: ReturnType<typeof useSpring>; sy: ReturnType<typeof useSpring>; index: number }) {
  const x = useTransform(sx, (v) => v * depth), y = useTransform(sy, (v) => v * depth);
  return (
    <motion.div style={{ x, y }} className={`absolute hidden sm:block ${cls}`} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 + index * 0.12 }}>
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
        className="glass flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-ink shadow-lg shadow-black/20">
        <I size={14} className="text-cyan" /> {label}
      </motion.div>
    </motion.div>
  );
}

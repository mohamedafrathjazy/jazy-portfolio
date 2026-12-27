"use client";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { Linkedin } from "@/components/ui/LinkedinIcon";
import { profile, specialties } from "@/data/site";
import { credentials } from "@/data/credentials";
import { Backdrop } from "@/components/three/Backdrop";
import { Button } from "@/components/ui/Button";

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingSpecialty() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % specialties.length), reduce ? 4200 : 2800);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <span className="relative block h-[1.6em] overflow-hidden" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span key={specialties[i]} className="absolute left-0 whitespace-nowrap font-display italic text-accent"
          initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: "-100%", opacity: 0 }} transition={{ duration: 0.6, ease }}>
          {specialties[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 }), sy = useSpring(my, { stiffness: 50, damping: 20 });
  const px = useTransform(sx, (v) => v * -12), py = useTransform(sy, (v) => v * -12);
  const fx = useTransform(sx, (v) => v * 10), fy = useTransform(sy, (v) => v * 10);
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const on = (e: PointerEvent) => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); };
    addEventListener("pointermove", on, { passive: true });
    return () => removeEventListener("pointermove", on);
  }, [reduce, mx, my]);

  const fade = (d: number) => ({ initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay: d, ease } });
  const badges = credentials.filter((c) => c.badge && c.visible !== false);

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 lg:pt-28">
      {/* atmosphere: warm spotlight, faint network, vignette */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_60%_55%_at_72%_38%,rgb(var(--accent)/0.16),transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 opacity-45"><Backdrop /></div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-bg to-transparent" />

      <div className="container grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.div {...fade(0.1)} className="flex items-center gap-4">
            <span className="h-px w-12 bg-accent" />
            <p className="eyebrow">{profile.name}</p>
          </motion.div>

          <h1 className="mt-8 font-display text-[clamp(2.5rem,6.4vw,4.1rem)] xl:text-[4.35rem] font-medium leading-[1.02] tracking-[-0.015em]">
            {[profile.headline[0], profile.headline[1]].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.1em]">
                <motion.span className={`block ${i === 1 ? "italic text-gradient" : "text-ink"}`}
                  initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.25 + i * 0.18, ease }}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div {...fade(0.6)} className="mt-8">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">Specialising in</span>
            <span className="mt-2 block text-[1.45rem] sm:text-[1.75rem]"><RotatingSpecialty /></span>
          </motion.div>

          <motion.p {...fade(0.7)} className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted">{profile.summary}</motion.p>

          <motion.div {...fade(0.8)} className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="/#projects">Explore my work <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" /></Button>
            {profile.cvPath && <Button href={profile.cvPath} variant="ghost" download ariaLabel="Download CV (PDF)"><Download size={15} /> Download CV</Button>}
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
              className="focus-ring group inline-flex min-h-[48px] items-center gap-2.5 px-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink">
              <Linkedin size={15} /> <span className="border-b border-accent/50 pb-0.5 transition-colors group-hover:border-accent group-hover:text-accent">LinkedIn</span>
            </a>
          </motion.div>

          {/* trust bar with the real badges */}
          <motion.div {...fade(0.95)} className="mt-14 border-t hairline pt-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">Certified &amp; affiliated</p>
            <ul className="mt-4 flex flex-wrap items-center gap-3">
              {badges.map((b) => (
                <li key={b.id} title={b.code ? `${b.name} (${b.code})` : b.name}
                  className="relative h-12 w-12 overflow-hidden rounded-full bg-white ring-1 ring-accent/30 transition-transform duration-300 hover:-translate-y-0.5">
                  <Image src={b.badge!} alt={b.code ? `${b.name} (${b.code}) badge` : `${b.name} badge`} fill sizes="48px" className="object-contain p-1" />
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* portrait: gallery-framed, untouched photograph */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.35, ease }}
          className="relative mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-[400px]">
          <motion.div aria-hidden style={{ x: fx, y: fy }} className="absolute -right-5 -top-5 bottom-5 left-5 border border-accent/40 sm:-right-6 sm:-top-6 sm:bottom-6 sm:left-6" />
          <motion.figure style={{ x: px, y: py }} className="relative">
            <div className="relative aspect-[3/4] overflow-hidden bg-bg-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
              <Image src={profile.photo} alt="Mohamed Afrath Jazy in a black suit and glasses" fill priority sizes="(max-width: 1024px) 360px, 400px" className="object-cover" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            <figcaption className="mt-5 flex items-center justify-between gap-4">
              <span className="font-display text-lg italic text-ink">{profile.title}</span>
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-muted"><MapPin size={11} /> {profile.location}</span>
            </figcaption>
          </motion.figure>
          <div className="absolute -left-4 top-10 hidden -rotate-90 origin-left text-[10px] font-semibold uppercase tracking-[0.4em] text-muted/70 lg:block" aria-hidden>
            Est. {profile.careerStart}
          </div>
        </motion.div>
      </div>

      <a href="#stats" className="focus-ring absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-muted md:flex">
        Scroll
        <span className="h-12 w-px overflow-hidden bg-line/15"><motion.span className="block h-5 w-px bg-accent" animate={reduce ? {} : { y: [-20, 48] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }} /></span>
      </a>
    </section>
  );
}

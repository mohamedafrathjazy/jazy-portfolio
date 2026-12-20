"use client";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { timeline } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JourneyMap } from "@/components/JourneyMap";

export function Journey() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // GSAP ScrollTrigger scrubs the progress line with the scroll position.
  useEffect(() => {
    if (reduce || !root.current || !line.current) return;
    let ctx: { revert: () => void } | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo(line.current, { scaleY: 0 }, {
          scaleY: 1, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
        });
      }, root);
    })();
    return () => ctx?.revert();
  }, [reduce]);

  return (
    <section id="journey" className="relative py-24 sm:py-32">
      <div className="container">
        <SectionHeading eyebrow="06 — Career journey" title="From Sri Lanka to Qatar. From support desk to systems ownership."
          lede="Each move added scope: a new country, more users, more sites, more critical systems — and more responsibility for keeping them secure." />
      </div>
      <JourneyMap />
      <div className="container">
        <p className="eyebrow mt-16">The journey in detail</p>
        <div ref={root} className="relative mt-10">
          <div aria-hidden className="absolute left-[19px] top-0 h-full w-px bg-line/15 md:left-1/2" />
          <div ref={line} aria-hidden className="absolute left-[19px] top-0 h-full w-px origin-top bg-gradient-to-b from-accent via-cyan to-platinum md:left-1/2" style={reduce ? {} : { transform: "scaleY(0)" }} />
          <ol className="space-y-12 md:space-y-20">
            {timeline.map((t, i) => {
              const right = i % 2 === 1;
              return (
                <li key={t.period} className="relative grid md:grid-cols-2 md:gap-16">
                  <span aria-hidden className="absolute left-[19px] top-6 z-10 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full border-2 border-cyan bg-bg md:left-1/2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                  </span>
                  <motion.div
                    className={`pl-12 md:pl-0 ${right ? "md:col-start-2" : "md:text-right"}`}
                    initial={reduce ? false : { opacity: 0, x: right ? 40 : -40, filter: "blur(6px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-mono text-xs tracking-[0.2em] text-cyan">{t.period}</p>
                    <div className="glass mt-3 rounded-3xl p-6 text-left sm:p-7">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-xl font-semibold text-ink">{t.role}</h3>
                          <p className="mt-1 text-sm text-muted">{t.place}</p>
                        </div>
                        <span className="chip shrink-0">{t.theme}</span>
                      </div>
                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                        {t.points.map((p) => <li key={p} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{p}</li>)}
                      </ul>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

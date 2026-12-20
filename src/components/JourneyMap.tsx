"use client";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Plane, MapPin, Building2, HeartPulse, ShieldCheck, Headphones } from "lucide-react";
import { profile, timeline } from "@/data/site";

/**
 * Scroll-driven story: the traveller (your photo) leaves Sri Lanka, flies to Qatar,
 * then climbs through each role. Illustrative map — not to scale.
 */
type Pt = { x: number; y: number };
type Layout = { w: number; h: number; stops: Pt[]; lk: Pt; qa: Pt; sea: Pt };

const wide: Layout = {
  w: 1000, h: 560,
  stops: [{ x: 150, y: 450 }, { x: 470, y: 330 }, { x: 680, y: 270 }, { x: 880, y: 120 }],
  lk: { x: 150, y: 450 }, qa: { x: 560, y: 300 }, sea: { x: 300, y: 300 },
};
const tall: Layout = {
  w: 400, h: 860,
  stops: [{ x: 110, y: 720 }, { x: 250, y: 500 }, { x: 140, y: 320 }, { x: 260, y: 120 }],
  lk: { x: 110, y: 720 }, qa: { x: 200, y: 420 }, sea: { x: 270, y: 660 },
};

const icons = [Headphones, Building2, HeartPulse, ShieldCheck];

function buildPath(s: Pt[], tallMode: boolean) {
  const [a, b, c, d] = s;
  // leg 1: flight arc over the sea; legs 2–3: the climb in Qatar
  const lift = tallMode ? { x: -120, y: 0 } : { x: 0, y: -260 };
  const c1 = { x: (a.x + b.x) / 2 + lift.x, y: Math.min(a.y, b.y) + lift.y };
  return `M${a.x} ${a.y} Q${c1.x} ${c1.y} ${b.x} ${b.y} C${b.x + (c.x - b.x) * 0.5} ${b.y}, ${c.x - (c.x - b.x) * 0.5} ${c.y}, ${c.x} ${c.y} C${c.x + (d.x - c.x) * 0.5} ${c.y}, ${d.x - (d.x - c.x) * 0.5} ${d.y}, ${d.x} ${d.y}`;
}

export function JourneyMap() {
  const reduce = useReducedMotion();
  const [tallMode, setTall] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const set = () => setTall(mq.matches);
    set(); mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  const L = tallMode ? tall : wide;
  const d = useMemo(() => buildPath(L.stops, tallMode), [L, tallMode]);

  const wrap = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(1);
  const [fracs, setFracs] = useState([0, 0.4, 0.7, 1]);
  const [pos, setPos] = useState<Pt>(L.stops[0]);
  const [progress, setProgress] = useState(reduce ? 1 : 0);

  // measure path length and where each stop sits along it
  useEffect(() => {
    const p = pathRef.current; if (!p) return;
    const total = p.getTotalLength(); setLen(total);
    const samples = Array.from({ length: 401 }, (_, i) => { const pt = p.getPointAtLength((i / 400) * total); return { f: i / 400, x: pt.x, y: pt.y }; });
    setFracs(L.stops.map((s) => samples.reduce((best, q) => (Math.hypot(q.x - s.x, q.y - s.y) < Math.hypot(best.x - s.x, best.y - s.y) ? q : best)).f));
    const end = p.getPointAtLength(reduce ? total : 0); setPos({ x: end.x, y: end.y });
  }, [d, L, reduce]);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.0005 });
  useMotionValueEvent(smooth, "change", (v) => {
    if (reduce || !pathRef.current) return;
    const f = Math.min(1, Math.max(0, (v - 0.04) / 0.86));
    setProgress(f);
    const pt = pathRef.current.getPointAtLength(f * len); setPos({ x: pt.x, y: pt.y });
  });

  const active = fracs.reduce((acc, f, i) => (progress >= f - 0.02 ? i : acc), 0);
  const flying = progress > 0.03 && progress < fracs[1] - 0.03;
  const t = timeline[active];

  return (
    <div ref={wrap} className={reduce ? "" : "relative h-[260vh]"}>
      <div className={reduce ? "" : "sticky top-0 flex h-[100svh] items-center"}>
        <div className="container grid w-full items-center gap-6 pt-16 md:grid-cols-[1.35fr_0.65fr] md:gap-10">
          {/* map */}
          <div className="glass hud scanlines relative overflow-hidden rounded-[28px]">
            <div className="hex-grid absolute inset-0 opacity-70" aria-hidden />
            <svg viewBox={`0 0 ${L.w} ${L.h}`} className="relative block h-auto max-h-[62svh] w-full md:max-h-none" role="img"
              aria-label={`Illustrated career route of ${profile.name}: Sri Lanka to Qatar, then IT Support Engineer, Healthcare IT Support and IT Administrator`}>
              <defs>
                <linearGradient id="route" x1="0" x2="1" y1="1" y2="0"><stop offset="0" stopColor="rgb(var(--cyan))" /><stop offset="1" stopColor="rgb(var(--accent))" /></linearGradient>
                <radialGradient id="glowLk"><stop offset="0" stopColor="rgb(var(--cyan))" stopOpacity="0.35" /><stop offset="1" stopColor="rgb(var(--cyan))" stopOpacity="0" /></radialGradient>
                <radialGradient id="glowQa"><stop offset="0" stopColor="rgb(var(--accent))" stopOpacity="0.35" /><stop offset="1" stopColor="rgb(var(--accent))" stopOpacity="0" /></radialGradient>
              </defs>
              {/* regions (stylised, not to scale) */}
              <circle cx={L.lk.x} cy={L.lk.y} r={tallMode ? 80 : 110} fill="url(#glowLk)" />
              <circle cx={L.qa.x} cy={L.qa.y} r={tallMode ? 190 : 260} fill="url(#glowQa)" />
              <text x={L.lk.x} y={L.lk.y + (tallMode ? 52 : 62)} textAnchor="middle" className="fill-cyan font-mono text-[15px] uppercase tracking-[0.25em]">Sri Lanka</text>
              <text x={tallMode ? 330 : L.qa.x + 30} y={tallMode ? 40 : 60} textAnchor="middle" className="fill-accent font-mono text-[15px] uppercase tracking-[0.25em]">Qatar · Doha</text>
              <text x={L.sea.x} y={L.sea.y} textAnchor="middle" className="fill-muted font-mono text-[12px] uppercase tracking-[0.3em]" opacity="0.6">Arabian Sea</text>
              {/* Doha skyline hint */}
              <g opacity="0.25" transform={tallMode ? "translate(30 40)" : "translate(720 40)"} className="text-platinum">
                {[[0, 40], [14, 62], [30, 30], [44, 80], [62, 52], [78, 70], [94, 36]].map(([x, h], i) => (
                  <rect key={i} x={x} y={90 - h} width="11" height={h} rx="2" fill="currentColor" />
                ))}
              </g>
              {/* route: dim full path + lit progress */}
              <path ref={pathRef} d={d} fill="none" stroke="rgb(var(--line))" strokeOpacity="0.18" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
              <path d={d} fill="none" stroke="url(#route)" strokeWidth="4" strokeLinecap="round"
                style={{ strokeDasharray: len, strokeDashoffset: len * (1 - progress), transition: reduce ? undefined : "stroke-dashoffset 80ms linear" }} />
              {/* milestones */}
              {L.stops.map((s, i) => {
                const reached = progress >= fracs[i] - 0.02;
                const I = icons[i];
                return (
                  <g key={i} transform={`translate(${s.x} ${s.y})`}>
                    <circle r={reached ? 22 : 16} fill="rgb(var(--surface))" stroke={reached ? "rgb(var(--cyan))" : "rgb(var(--line))"} strokeOpacity={reached ? 1 : 0.3} strokeWidth="2" style={{ transition: "all .4s" }} />
                    <foreignObject x="-10" y="-10" width="20" height="20"><I size={20} className={reached ? "text-cyan" : "text-muted"} /></foreignObject>
                    <text y={tallMode ? (i === 1 ? 46 : -36) : -34} x={tallMode ? 0 : 0} textAnchor="middle" className={`font-display text-[15px] font-semibold ${reached ? "fill-ink" : "fill-muted"}`}>{timeline[i].period.split(" ")[0]}</text>
                  </g>
                );
              })}
              {/* traveller */}
              <g transform={`translate(${pos.x} ${pos.y})`}>
                {!reduce && <circle r="44" fill="rgb(var(--cyan))" opacity="0.15"><animate attributeName="r" values="34;50;34" dur="2.4s" repeatCount="indefinite" /></circle>}
                <circle r="31" fill="rgb(var(--bg))" stroke="url(#route)" strokeWidth="3" />
                <foreignObject x="-28" y="-28" width="56" height="56">
                  <div className="h-14 w-14 rounded-full" style={{ backgroundImage: `url(${profile.photo})`, backgroundSize: "640% auto", backgroundPosition: "53.5% 24%" }} />
                </foreignObject>
                {flying && (
                  <g transform="translate(26 -40)">
                    <circle r="15" fill="rgb(var(--accent))" />
                    <foreignObject x="-9" y="-9" width="18" height="18"><Plane size={18} className="text-white" /></foreignObject>
                  </g>
                )}
              </g>
            </svg>
            <p className="absolute bottom-3 right-4 hidden sm:block font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">Illustrative · not to scale</p>
          </div>

          {/* current chapter */}
          <div aria-live="polite">
            <p className="eyebrow flex items-center gap-2"><MapPin size={12} /> Chapter {active + 1} of {timeline.length}</p>
            <motion.div key={active} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="glass gradient-border mt-4 rounded-3xl p-6">
              <p className="font-mono text-xs tracking-[0.2em] text-cyan">{t.period}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{t.role}</h3>
              <p className="mt-1 text-sm text-muted">{t.place}</p>
              <ul className="mt-4 hidden space-y-2 text-sm leading-relaxed text-muted sm:block">
                {t.points.map((p) => <li key={p} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{p}</li>)}
              </ul>
            </motion.div>
            <div className="mt-4 flex gap-1.5" aria-hidden>
              {timeline.map((_, i) => <span key={i} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-gradient-to-r from-accent to-cyan" : "bg-line/15"}`} />)}
            </div>
            {!reduce && <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Keep scrolling to travel</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

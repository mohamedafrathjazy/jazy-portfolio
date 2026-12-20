import { stats } from "@/data/site";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

export function Stats() {
  return (
    <section id="stats" className="relative py-16 sm:py-20" aria-label="Professional statistics">
      <div className="container">
        <div className="hud glass gradient-border grid grid-cols-2 rounded-3xl lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}
              className={`relative px-5 py-8 sm:px-8 sm:py-10 ${i % 2 === 1 ? "border-l hairline" : ""} ${i >= 2 ? "border-t hairline lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <p className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                {s.prefix && <span className="text-cyan">{s.prefix}</span>}
                <CountUp to={s.value} />
                {s.suffix && <span className="text-accent">{s.suffix}</span>}
              </p>
              <p className="mt-3 text-sm font-medium text-ink">{s.label}</p>
              <p className="mt-1 text-xs text-muted">{s.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

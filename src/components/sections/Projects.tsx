import Link from "next/link";
import { ArrowUpRight, Target, Wrench, User, TrendingUp } from "lucide-react";
import { caseStudies, flagship } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Icon } from "@/components/ui/Icon";
import { WorkflowStepper } from "@/components/WorkflowStepper";
import { Button } from "@/components/ui/Button";

export function Projects() {
  const blocks = [
    { icon: Target, t: "Business problem", c: <p>{flagship.problem}</p> },
    { icon: Wrench, t: "Technical solution", c: <p>{flagship.solution}</p> },
    { icon: User, t: "My contribution", c: <ul className="space-y-1.5">{flagship.contribution.map((x) => <li key={x}>— {x}</li>)}</ul> },
    { icon: TrendingUp, t: "Business value", c: <ul className="space-y-1.5">{flagship.value.map((x) => <li key={x}>— {x}</li>)}</ul> },
  ];
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="container">
        <SectionHeading eyebrow="04 — Projects" title="Case studies in connecting, securing and automating."
          lede="Conceptual demonstrations with sanitised details — showing how I think about problems, not exposing anyone’s environment." />

        {/* Flagship */}
        <Reveal className="mt-14">
          <article className="glass gradient-border overflow-hidden rounded-[32px]">
            <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip border-cyan/40 text-cyan">{flagship.kicker}</span>
                  <span className="chip">{flagship.status}</span>
                </div>
                <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{flagship.title}</h3>
                <p className="mt-4 text-muted">{flagship.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-2">{flagship.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
                <div className="mt-8"><Button href={`/projects/${flagship.slug}/`} variant="ghost">Open case study <ArrowUpRight size={16} /></Button></div>
              </div>
              <div className="rounded-3xl border hairline bg-bg/40 p-5 sm:p-7">
                <WorkflowStepper steps={flagship.flow} label="Management portal workflow" />
              </div>
            </div>
            <div className="grid border-t hairline sm:grid-cols-2 lg:grid-cols-4">
              {blocks.map((b, i) => (
                <div key={b.t} className={`p-6 text-sm leading-relaxed text-muted sm:p-8 ${i > 0 ? "border-t hairline sm:border-t-0" : ""} ${i % 2 ? "sm:border-l" : ""} ${i === 2 ? "sm:border-t lg:border-l lg:border-t-0" : ""} ${i === 3 ? "sm:border-t lg:border-t-0" : ""}`}>
                  <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink"><b.icon size={14} className="text-cyan" /> {b.t}</p>
                  {b.c}
                </div>
              ))}
            </div>
          </article>
        </Reveal>

        {/* More case studies */}
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.06}>
              <TiltCard className="rounded-3xl">
                <Link href={`/projects/${p.slug}/`} className="focus-ring glass group flex h-full flex-col rounded-3xl p-6 transition-colors hover:border-accent/40 sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/12 text-accent"><Icon name={p.icon} size={20} /></span>
                    <ArrowUpRight size={18} className="text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" />
                  </div>
                  <p className="eyebrow mt-6">{p.kicker}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{p.status}</p>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Info, Target, Wrench, User, TrendingUp } from "lucide-react";
import { allProjects } from "@/data/projects";
import { WorkflowStepper } from "@/components/WorkflowStepper";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = allProjects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, alternates: { canonical: `/projects/${p.slug}/` } };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = allProjects.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = allProjects[idx];
  const next = allProjects[(idx + 1) % allProjects.length];
  const blocks = [
    { icon: Target, t: "Business problem", c: <p>{p.problem}</p> },
    { icon: Wrench, t: "Technical solution", c: <p>{p.solution}</p> },
    { icon: User, t: "My contribution", c: <ul className="space-y-2">{p.contribution.map((x) => <li key={x}>— {x}</li>)}</ul> },
    { icon: TrendingUp, t: "Business value", c: <ul className="space-y-2">{p.value.map((x) => <li key={x}>— {x}</li>)}</ul> },
  ];
  return (
    <div className="relative">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_top,rgb(var(--accent)/0.2),transparent_60%)]" />
      <div aria-hidden className="tech-grid absolute inset-x-0 top-0 -z-10 h-[520px] [mask-image:linear-gradient(black,transparent)]" />
      <div className="container pb-24 pt-32 sm:pt-40">
        <Link href="/#projects" className="focus-ring inline-flex items-center gap-1.5 rounded text-sm text-muted hover:text-ink"><ArrowLeft size={14} /> All projects</Link>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent"><Icon name={p.icon} size={18} /></span>
          <span className="chip border-cyan/40 text-cyan">{p.kicker}</span><span className="chip">{p.status}</span>
        </div>
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-ink">{p.title}</h1>
        <p className="lede">{p.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>

        <Reveal className="mt-14">
          <div className="glass gradient-border rounded-[28px] p-6 sm:p-10"><WorkflowStepper steps={p.flow} label={`${p.title} workflow`} /></div>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {blocks.map((b, i) => (
            <Reveal key={b.t} delay={i * 0.06}>
              <section className="glass h-full rounded-3xl p-7 text-sm leading-relaxed text-muted">
                <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink"><b.icon size={14} className="text-cyan" /> {b.t}</h2>
                {b.c}
              </section>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 flex items-start gap-2 text-xs text-muted"><Info size={14} className="mt-0.5 shrink-0 text-cyan" />Conceptual case study with sanitised details. Diagrams are illustrative and do not represent any organisation’s actual environment.</p>

        <Link href={`/projects/${next.slug}/`} className="focus-ring glass group mt-14 flex items-center justify-between rounded-3xl p-7">
          <div><p className="eyebrow">Next case study</p><p className="mt-2 font-display text-xl font-semibold text-ink">{next.title}</p></div>
          <ArrowRight className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-cyan" />
        </Link>
      </div>
    </div>
  );
}

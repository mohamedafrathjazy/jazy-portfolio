import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Download } from "lucide-react";
import { publishedArticles, type Block } from "@/data/articles";
import { profile } from "@/data/site";
import { Button } from "@/components/ui/Button";

export function generateStaticParams() {
  return publishedArticles.map((a) => ({ slug: a.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = publishedArticles.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt, alternates: { canonical: `/knowledge/${a.slug}/` }, openGraph: { type: "article", title: a.title, description: a.excerpt, publishedTime: a.date, authors: [profile.name] } };
}

function render(b: Block, i: number) {
  if ("h2" in b) return <h2 key={i}>{b.h2}</h2>;
  if ("h3" in b) return <h3 key={i}>{b.h3}</h3>;
  if ("ul" in b) return <ul key={i}>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
  return <p key={i}>{b.p}</p>;
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = publishedArticles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <article className="container max-w-3xl pb-24 pt-32 sm:pt-40">
      <Link href="/knowledge/" className="focus-ring inline-flex items-center gap-1.5 rounded text-sm text-muted hover:text-ink"><ArrowLeft size={14} /> Knowledge hub</Link>
      <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-muted">
        <span className="chip">{a.category}</span>
        <time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time>
        <span className="flex items-center gap-1"><Clock size={12} /> {a.readMinutes} min read</span>
      </div>
      <h1 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">{a.title}</h1>
      <p className="mt-5 text-lg text-muted">{a.excerpt}</p>
      {a.download && (
        <div className="glass gradient-border mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
          <p className="text-sm text-ink">The complete write-up is available as a PDF.</p>
          <Button href={a.download.href} download ariaLabel={`${a.download.label} (PDF)`}><Download size={16} /> {a.download.label}</Button>
        </div>
      )}
      <div className="prose-hub mt-6">{a.body.map(render)}</div>
      <p className="mt-14 border-t hairline pt-6 text-sm text-muted">Written by {profile.name} · <a className="text-accent hover:text-cyan" href={profile.linkedin} target="_blank" rel="noopener noreferrer">Discuss on LinkedIn</a></p>
    </article>
  );
}

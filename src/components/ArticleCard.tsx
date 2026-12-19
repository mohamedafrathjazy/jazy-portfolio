import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Article } from "@/data/articles";

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link href={`/knowledge/${a.slug}/`} className="focus-ring glass group flex h-full flex-col rounded-3xl p-6 transition-colors hover:border-accent/40">
      <div className="flex items-center justify-between text-xs text-muted">
        <span className="chip">{a.category}</span>
        <span className="flex items-center gap-1"><Clock size={12} /> {a.readMinutes} min</span>
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-ink">{a.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{a.excerpt}</p>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent group-hover:text-cyan">Read <ArrowUpRight size={14} /></span>
    </Link>
  );
}

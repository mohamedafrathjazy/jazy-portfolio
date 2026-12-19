import Image from "next/image";
import Link from "next/link";
import { Download, ArrowUpRight } from "lucide-react";
import type { Article } from "@/data/articles";
import { Button } from "@/components/ui/Button";

export function FeaturedArticle({ a }: { a: Article }) {
  return (
    <article className="glass gradient-border grid gap-8 overflow-hidden rounded-[32px] p-6 sm:p-10 md:grid-cols-[auto_1fr] md:items-center">
      <div className="relative mx-auto h-36 w-36 shrink-0 sm:h-44 sm:w-44">
        <div aria-hidden className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgb(139_92_246/0.35),transparent_65%)] blur-xl" />
        <Image src="/images/badges/itil-5-foundation.webp" alt="ITIL Version 5 Foundation badge" fill sizes="176px" className="rounded-full object-contain" />
      </div>
      <div>
        <div className="flex flex-wrap gap-2"><span className="chip border-cyan/40 text-cyan">Featured</span><span className="chip">{a.category}</span></div>
        <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{a.title}</h3>
        <p className="mt-3 max-w-2xl text-muted">{a.excerpt}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          {a.download && <Button href={a.download.href} download ariaLabel={`${a.download.label} (PDF)`}><Download size={16} /> {a.download.label}</Button>}
          <Link href={`/knowledge/${a.slug}/`} className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-sm font-medium text-ink hover:text-cyan">Read the summary <ArrowUpRight size={15} /></Link>
        </div>
      </div>
    </article>
  );
}

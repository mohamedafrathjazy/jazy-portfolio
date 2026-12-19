import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { publishedArticles } from "@/data/articles";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArticleCard } from "@/components/ArticleCard";
import { FeaturedArticle } from "@/components/FeaturedArticle";

export function KnowledgePreview() {
  const featured = publishedArticles.find((a) => a.featured);
  const rest = publishedArticles.filter((a) => a !== featured).slice(0, 3);
  return (
    <section id="knowledge" className="relative py-24 sm:py-32">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="08 — Knowledge hub" title="Learning in public."
            lede="Certification experiences, infrastructure tutorials, security articles and professional reflections." />
          <Link href="/knowledge/" className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-full text-sm font-semibold text-accent hover:text-cyan">All articles <ArrowRight size={16} /></Link>
        </div>
        {featured && <Reveal className="mt-12"><FeaturedArticle a={featured} /></Reveal>}
        <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((a, i) => <Reveal as="li" key={a.slug} delay={i * 0.06}><ArticleCard a={a} /></Reveal>)}
        </ul>
      </div>
    </section>
  );
}

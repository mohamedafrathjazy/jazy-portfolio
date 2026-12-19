import type { Metadata } from "next";
import { publishedArticles } from "@/data/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { FeaturedArticle } from "@/components/FeaturedArticle";

export const metadata: Metadata = {
  title: "Knowledge Hub",
  description: "Certification experiences, infrastructure tutorials, cybersecurity articles and professional reflections by Mohamed Afrath Jazy.",
  alternates: { canonical: "/knowledge/" },
};

export default function KnowledgeHub() {
  const featured = publishedArticles.find((a) => a.featured);
  const cats = Array.from(new Set(publishedArticles.map((a) => a.category)));
  return (
    <div className="container pb-24 pt-32 sm:pt-40">
      <p className="eyebrow">Knowledge hub</p>
      <h1 className="h-section mt-3">Learning in public.</h1>
      <p className="lede">Certification experiences, infrastructure tutorials, cybersecurity articles and professional reflections.</p>
      {featured && <div className="mt-12"><FeaturedArticle a={featured} /></div>}
      {cats.map((c) => {
        const items = publishedArticles.filter((a) => a.category === c && a !== featured);
        if (!items.length) return null;
        return (
          <section key={c} className="mt-14" aria-labelledby={`cat-${c}`}>
            <h2 id={`cat-${c}`} className="font-display text-xl font-semibold text-ink">{c}</h2>
            <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map((a) => <li key={a.slug}><ArticleCard a={a} /></li>)}</ul>
          </section>
        );
      })}
    </div>
  );
}

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { NewsletterSection } from "@/components/site/newsletter-section";
import { NewsArticleTrigger } from "@/components/site/news-article-trigger";
import { newsItems } from "@/lib/content";

export const metadata = {
  title: "News & Insights — Food Arabia Exhibition",
  description:
    "Updates on exhibitor recruitment, programme announcements, and market insights from Food Arabia 2026.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function NewsPage() {
  const [hero, ...rest] = newsItems;

  return (
    <>
      <PageHeader
        eyebrow="News & Insights"
        title="Updates from Food Arabia"
        description="Event announcements, exhibitor news, programme updates, and industry insights from the Food Arabia team."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "News" }]}
      />

      {/* Featured article — full-width hero */}
      <section className="py-12 md:py-16 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <NewsArticleTrigger
            id={hero.id}
            className="group relative block w-full aspect-[21/9] md:aspect-[3/1] overflow-hidden bg-ink"
          >
            <Image
              src={hero.image}
              alt={hero.title}
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            {/* Left gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
            {/* Content */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-xl p-8 md:p-12 lg:p-16">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-block bg-brand text-white text-[10px] font-semibold uppercase tracking-[0.18em] px-3 py-1.5">
                    {hero.category}
                  </span>
                  <span className="text-xs text-white/60">
                    {formatDate(hero.date)}
                  </span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-[1.1] text-balance mb-4">
                  {hero.title}
                </h2>
                <p className="text-sm md:text-base text-white/75 leading-relaxed mb-6 max-w-md">
                  {hero.excerpt}
                </p>
                <span className="group/cta inline-flex items-center gap-2 text-sm font-semibold text-white">
                  Read article
                  <span className="relative inline-flex h-5 w-5 items-center justify-center">
                    <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                  </span>
                </span>
              </div>
            </div>
          </NewsArticleTrigger>
        </div>
      </section>

      {/* All articles — 2-column grid of cards */}
      <section className="py-12 md:py-16 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <div className="flex items-center gap-2 mb-8">
            <span className="h-px w-8 bg-brand" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              All Articles
            </span>
          </div>
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            {rest.map((item) => (
              <NewsArticleTrigger
                key={item.id}
                id={item.id}
                className="group grid sm:grid-cols-[40%_1fr] overflow-hidden bg-card border border-border hover:border-brand/40 transition-colors text-left"
              >
                <div className="relative aspect-square sm:aspect-auto sm:min-h-[200px] bg-ink overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 30vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 md:p-6 flex flex-col">
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
                      {item.category}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {formatDate(item.date)}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-ink text-base md:text-lg leading-snug mb-2 group-hover:text-brand transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4">
                    {item.excerpt}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                    Read article
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </NewsArticleTrigger>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}

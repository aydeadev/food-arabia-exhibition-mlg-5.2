import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { NewsletterSection } from "@/components/site/newsletter-section";
import { NewsArticleTrigger } from "@/components/site/news-article-trigger";
import { Reveal } from "@/components/site/reveal";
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

const categories = ["All", "Event News", "Programme", "Market Insights"] as const;

const mediaGallery = [
  {
    src: "/images/experiences/conference.png",
    caption: "Conference keynote — Main Stage",
    category: "Conference",
  },
  {
    src: "/images/experiences/demonstrations.png",
    caption: "Live cooking demonstration",
    category: "Demonstrations",
  },
  {
    src: "/images/experiences/matchmaking.png",
    caption: "B2B matchmaking meeting",
    category: "Matchmaking",
  },
  {
    src: "/images/experiences/pavilions.png",
    caption: "Country pavilions entrance",
    category: "Pavilions",
  },
  {
    src: "/images/news/news-1.png",
    caption: "Exhibitor recruitment launch",
    category: "Event News",
  },
  {
    src: "/images/news/news-3.png",
    caption: "MENA food trade outlook",
    category: "Market Insights",
  },
];

type SearchParams = Promise<{ category?: string }>;

export default async function NewsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { category = "All" } = await searchParams;
  const activeCategory =
    (categories as readonly string[]).includes(category) ? category : "All";

  const [hero, ...rest] = newsItems;
  const filteredItems =
    activeCategory === "All"
      ? newsItems
      : newsItems.filter((n) => n.category === activeCategory);

  return (
    <>
      <PageHeader
        eyebrow="News & Insights"
        title="Updates from Food Arabia"
        description="Event announcements, exhibitor news, programme updates, and industry insights from the Food Arabia team."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "News" }]}
      />

      {/* Category filter bar */}
      <section className="py-8 md:py-10 bg-background border-b border-border sticky top-16 md:top-20 z-30 backdrop-blur supports-[backdrop-filter]:bg-background/85">
        <div className="mx-auto max-w-frame container-px">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground hidden sm:inline">
                Filter
              </span>
              <span className="h-px w-6 bg-brand hidden sm:inline" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand sm:hidden">
                Filter by category
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isActive = cat === activeCategory;
                return (
                  <Link
                    key={cat}
                    href={cat === "All" ? "/news" : `/news?category=${encodeURIComponent(cat)}`}
                    scroll={false}
                    className={
                      isActive
                        ? "inline-flex items-center gap-1.5 bg-brand text-white px-3.5 py-1.5 text-xs font-semibold transition-colors"
                        : "inline-flex items-center gap-1.5 border border-border bg-card text-ink/75 px-3.5 py-1.5 text-xs font-medium hover:border-brand hover:text-brand transition-colors"
                    }
                  >
                    {cat}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured article — full-width hero */}
      {activeCategory === "All" && (
        <section className="py-12 md:py-16 bg-background">
          <div className="mx-auto max-w-frame container-px">
            <Reveal>
              <div className="flex items-center gap-2 mb-6">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Featured Article
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <NewsArticleTrigger
                id={hero.id}
                className="group relative block w-full aspect-[21/9] md:aspect-[3/1] overflow-hidden bg-ink text-left"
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
            </Reveal>
          </div>
        </section>
      )}

      {/* All articles — 2-column grid of cards */}
      <section className="py-12 md:py-16 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="flex items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-2">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  {activeCategory === "All" ? "All Articles" : activeCategory}
                </span>
              </div>
              <div className="text-xs text-muted-foreground">
                {filteredItems.length}{" "}
                {filteredItems.length === 1 ? "article" : "articles"}
              </div>
            </div>
          </Reveal>
          {filteredItems.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              {filteredItems.map((item, i) => (
                <Reveal key={item.id} delay={(i % 2) * 0.1}>
                  <NewsArticleTrigger
                    id={item.id}
                    className="group grid sm:grid-cols-[40%_1fr] overflow-hidden bg-card border border-border hover:border-brand/40 transition-colors text-left w-full"
                  >
                    <div className="relative aspect-square sm:aspect-auto sm:min-h-[220px] bg-ink overflow-hidden">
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
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="border border-dashed border-border bg-card p-12 text-center">
                <p className="text-sm text-muted-foreground">
                  No articles in this category yet. Check back soon.
                </p>
                <Link
                  href="/news"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                >
                  View all articles
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Media Gallery */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Media Gallery
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                Inside Food Arabia
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                A visual preview of the conference programme, exhibition floor,
                and event experiences. The full photo gallery will be published
                as the event approaches.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {mediaGallery.map((media, i) => (
              <Reveal
                key={media.caption}
                delay={(i % 3) * 0.08}
                className={
                  i === 0
                    ? "col-span-2 md:col-span-2 row-span-2"
                    : ""
                }
              >
                <figure className="group relative overflow-hidden bg-ink h-full">
                  <div
                    className={
                      i === 0
                        ? "relative aspect-[16/10] md:aspect-[16/9]"
                        : "relative aspect-[4/3]"
                    }
                  >
                    <Image
                      src={media.src}
                      alt={media.caption}
                      fill
                      sizes={
                        i === 0
                          ? "(max-width: 768px) 100vw, 66vw"
                          : "(max-width: 768px) 50vw, 33vw"
                      }
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                  </div>
                  <figcaption className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Camera className="h-3 w-3 text-brand" />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
                        {media.category}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-white leading-snug">
                      {media.caption}
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}

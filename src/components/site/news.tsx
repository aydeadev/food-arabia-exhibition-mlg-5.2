import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { newsItems } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "./reveal";

const SMOOTH = "cubic-bezier(0.22,1,0.36,1)";

// Article routing with fallback (same pattern as sectors).
// EMPTY for now → every card lands on /news. Add a slug here when its
// /news/[slug] page exists and it will auto-route.
const NEWS_PAGES_READY: string[] = [];
function articleHref(id: string): string {
  return NEWS_PAGES_READY.includes(id) ? `/news/${id}` : "/news";
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Thin brand rule that wipes in from the left on hover (the card's only motion) */
function TopWipe() {
  return (
    <span
      aria-hidden
      className="absolute inset-x-0 top-0 z-20 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
      style={{ transitionTimingFunction: SMOOTH }}
    />
  );
}

export function News() {
  const lead = newsItems[0];
  const secondaries = newsItems.slice(1, 4); // home shows the best 3–4; /news holds all

  if (!lead) return null;

  // Count-aware columns → never an empty cell (2 items = 2 cols, 3 = 3 cols)
  const secCols =
    secondaries.length >= 3
      ? "sm:grid-cols-3"
      : secondaries.length === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-1";

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          {/* Heading row */}
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="News & Insights"
                title="Updates from Food Arabia"
                align="left"
              />
              <Link
                href="/news"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
              >
                View all news
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {/* ── Lead story — horizontal editorial card ── */}
          <Reveal>
            <Link
              href={articleHref(lead.id)}
              aria-label={lead.title}
              className="group relative block overflow-hidden border border-border bg-card transition-colors duration-300 hover:border-ink/20 md:grid md:h-[400px] md:grid-cols-2"
            >
              <TopWipe />

              {/* Image left — fixed 400px on desktop, intrinsic ratio on mobile (never collapses) */}
              <div className="relative aspect-[16/10] md:aspect-auto">
                <Image
                  src={lead.image}
                  alt={lead.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Text right */}
              <div className="flex flex-col justify-center p-6 md:p-10">
                <div className="mb-3 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em]">
                  <span className="text-brand">{lead.category}</span>
                  <span className="font-medium normal-case tracking-normal text-muted-foreground">
                    {formatDate(lead.date)}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold leading-[1.1] tracking-tight text-ink text-balance line-clamp-3 transition-colors duration-300 group-hover:text-brand md:text-4xl">
                  {lead.title}
                </h3>
                {lead.excerpt && (
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground line-clamp-3 md:text-base">
                    {lead.excerpt}
                  </p>
                )}
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Read article
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* ── Secondary stories — count-aware row (no void) ── */}
          {secondaries.length > 0 && (
            <Reveal delay={0.1}>
              <div className={`mt-5 grid grid-cols-1 gap-5 ${secCols}`}>
                {secondaries.map((item) => (
                  <Link
                    key={item.id}
                    href={articleHref(item.id)}
                    aria-label={item.title}
                    className="group relative flex h-full flex-col overflow-hidden border border-border bg-card transition-colors duration-300 hover:border-ink/20"
                  >
                    <TopWipe />

                    {/* Image top — intrinsic ratio (never collapses) */}
                    <div className="relative aspect-[16/9] w-full shrink-0 bg-stone">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>

                    {/* Text */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.16em]">
                        <span className="text-brand">{item.category}</span>
                        <span className="font-medium normal-case tracking-normal text-muted-foreground">
                          {formatDate(item.date)}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-base font-bold leading-snug text-ink line-clamp-3 transition-colors duration-300 group-hover:text-brand md:text-lg">
                        {item.title}
                      </h3>
                      {item.excerpt && (
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                          {item.excerpt}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
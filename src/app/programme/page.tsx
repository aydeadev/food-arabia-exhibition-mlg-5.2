import {
  Calendar,
  Clock,
  Mic2,
  LayoutGrid,
  Layers,
  Tag,
  ArrowUpRight,
  MapPin,
} from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Speakers } from "@/components/site/speakers";
import { FinalCTA } from "@/components/site/final-cta";
import { Reveal } from "@/components/site/reveal";
import { CTAButton } from "@/components/site/cta-button";
import {
  programmeThemes,
  programmeFormats,
  programmeSchedule,
  siteConfig,
} from "@/lib/content";

export const metadata = {
  title: "Programme — Food Arabia Exhibition",
  description:
    "Ten conference themes, 40+ sessions, and industry leaders across food safety, halal, AI, and sustainable agriculture. View the full Food Arabia 2026 programme.",
};

const stats = [
  { value: "3", label: "Days" },
  { value: "40+", label: "Sessions" },
  { value: "10", label: "Themes" },
  { value: "5", label: "Formats" },
];

const dayThemes = [
  {
    day: "Day 1",
    date: "Tue 17 Nov",
    theme: "Food Safety & Quality",
    summary:
      "Opening day focused on food safety regulation, HACCP implementation, halal certification harmonisation, and cold-chain integrity in hot climates.",
  },
  {
    day: "Day 2",
    date: "Wed 18 Nov",
    theme: "Innovation & Technology",
    summary:
      "AI in food processing, smart manufacturing, sustainable packaging, and digital transformation case studies from regional and international manufacturers.",
  },
  {
    day: "Day 3",
    date: "Thu 19 Nov",
    theme: "Trade & Investment",
    summary:
      "MENA food import outlook, export opportunities, investor pitches from regional food-tech startups, and a ministerial panel on regional food security.",
  },
];

const formatDescriptions: Record<string, string> = {
  "Keynote presentations": "Single-speaker headline talks on the Main Stage from leading authorities across each theme.",
  "Panel discussions": "Multi-speaker panels with moderated Q&A on cross-cutting industry topics and regional case studies.",
  "Technical workshops": "Hands-on, small-group workshops for technical practitioners — HACCP, audits, line optimisation.",
  "Case study sessions": "Real-world case studies from manufacturers, retailers, and supply-chain operators sharing results.",
  "Roundtable debates": "Closed-format roundtables for senior decision-makers to debate policy, regulation, and strategy.",
};

export default function ProgrammePage() {
  return (
    <>
      <PageHeader
        eyebrow="Conference Programme"
        title="Three days of industry insight"
        description="Bringing together international experts, industry leaders, policymakers, researchers, and innovators to discuss the latest developments affecting the food and beverage sector."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programme" }]}
      />

      {/* Stats strip — dark bg */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
              {stats.map((stat, i) => (
                <div key={i} className="p-6 md:p-8 text-center md:text-left">
                  <div className="font-display text-3xl md:text-4xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-white/60 mt-1.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Programme Overview */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Programme Overview
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                A multi-track conference running parallel to the exhibition floor
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 space-y-4">
              <p className="text-base text-muted-foreground leading-relaxed">
                The Food Arabia conference programme runs across all three event
                days in parallel with the exhibition. Each day is organised around
                a central theme — Day 1 on Food Safety &amp; Quality, Day 2 on
                Innovation &amp; Technology, and Day 3 on Trade &amp; Investment.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Ten thematic tracks span the full programme: food safety, AI in
                food, sustainable agriculture, halal certification, smart
                manufacturing, supply chain &amp; logistics, food security,
                digital transformation, export opportunities, and investment
                trends. Sessions are delivered in five formats — from Main Stage
                keynotes to closed roundtables.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                The full schedule with confirmed speakers will be published closer
                to the event. Visitors can register to receive programme updates
                as speakers are confirmed.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="border-l-2 border-brand pl-4">
                  <div className="flex items-center gap-1.5 text-brand">
                    <Calendar className="h-4 w-4" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                      Dates
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-ink">
                    {siteConfig.eventDate}
                  </div>
                </div>
                <div className="border-l-2 border-brand pl-4">
                  <div className="flex items-center gap-1.5 text-brand">
                    <Clock className="h-4 w-4" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                      Hours
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-ink">
                    {siteConfig.openingHours}
                  </div>
                </div>
                <div className="border-l-2 border-brand pl-4">
                  <div className="flex items-center gap-1.5 text-brand">
                    <Mic2 className="h-4 w-4" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                      Speakers
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-ink">
                    200+ expected
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Day themes */}
          <div className="mt-16 grid md:grid-cols-3 gap-4 md:gap-6">
            {dayThemes.map((day, i) => (
              <Reveal key={day.day} delay={i * 0.1}>
                <div className="h-full border border-border bg-secondary/40 p-6">
                  <div className="flex items-baseline justify-between mb-4">
                    <div className="font-display text-2xl font-bold text-ink">
                      {day.day}
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                      {day.date}
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-ink mb-2">
                    {day.theme}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {day.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Conference Themes — all 10 as cards */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Conference Themes
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                Ten thematic tracks across the three days
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                Themes are mapped to day tracks. Each track includes keynotes,
                panels, and workshops — browse the full directory of sessions in
                the programme modal.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
            {programmeThemes.map((theme, i) => (
              <Reveal key={theme.id} delay={(i % 5) * 0.05}>
                <div className="group h-full flex flex-col border border-border bg-card p-5 hover:border-brand/40 transition-colors">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="font-display text-xs font-bold text-brand/70 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {theme.count} sessions
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-ink text-base leading-tight group-hover:text-brand transition-colors">
                    {theme.name}
                  </h3>
                  <div className="mt-auto pt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Tag className="h-3 w-3 text-brand/70" />
                    <span>Theme {String(i + 1).padStart(2, "0")}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Programme Formats */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Programme Formats
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance mb-4">
                Five ways sessions are delivered
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                The programme uses five distinct formats so attendees can choose
                how they learn — from large-stage keynotes to closed-door
                roundtables for senior decision-makers.
              </p>
            </Reveal>
            <div className="lg:col-span-8">
              <ul className="border-y border-border divide-y divide-border">
                {programmeFormats.map((format, i) => (
                  <Reveal as="li" key={format} delay={i * 0.08} className="list-none">
                    <div className="flex items-start gap-6 py-5">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center bg-brand/10 text-brand">
                        {i === 0 && <Mic2 className="h-5 w-5" />}
                        {i === 1 && <Layers className="h-5 w-5" />}
                        {i === 2 && <LayoutGrid className="h-5 w-5" />}
                        {i === 3 && <Tag className="h-5 w-5" />}
                        {i === 4 && <Calendar className="h-5 w-5" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-4 mb-1">
                          <h3 className="font-display font-bold text-ink text-base">
                            {format}
                          </h3>
                          <span className="font-display text-xs font-bold text-brand/70 tabular-nums">
                            0{i + 1}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {formatDescriptions[format]}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Programme Schedule Preview — 3-day schedule */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-px w-8 bg-brand" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                    Programme Schedule Preview
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                  Three days, mapped hour by hour
                </h2>
                <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                  A preview of the daily schedule across the three event days.
                  Each day is anchored by a headline theme, with keynotes,
                  panels, workshops, and networking running in parallel to the
                  exhibition floor. The full schedule with confirmed speakers
                  will be published closer to the event.
                </p>
              </div>
              <CTAButton
                modal="brochure"
                label="Download Programme"
                className="group inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-brand transition-colors self-start md:self-auto"
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            {programmeSchedule.days.map((day, dayIdx) => {
              const daySessions = programmeSchedule.sessions.filter(
                (s) => s.day === day.id
              );
              return (
                <Reveal key={day.id} delay={dayIdx * 0.1}>
                  <div className="h-full flex flex-col border border-border bg-card">
                    {/* Day header */}
                    <div className="bg-ink text-white p-5 md:p-6">
                      <div className="flex items-baseline justify-between mb-1">
                        <span className="font-display text-2xl font-bold text-white">
                          {day.label}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                          {day.date}
                        </span>
                      </div>
                      <div className="text-xs text-white/60 uppercase tracking-[0.14em]">
                        {day.theme}
                      </div>
                    </div>
                    {/* Sessions list */}
                    <ul className="divide-y divide-border">
                      {daySessions.map((session, i) => (
                        <li
                          key={i}
                          className="p-4 md:p-5 hover:bg-secondary/40 transition-colors"
                        >
                          <div className="flex items-baseline justify-between gap-3 mb-1.5">
                            <div className="flex items-center gap-2 text-xs font-semibold text-brand tabular-nums">
                              <Clock className="h-3 w-3" />
                              {session.time}–{session.endTime}
                            </div>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                              {session.format}
                            </span>
                          </div>
                          <h3 className="font-display font-semibold text-ink text-sm leading-snug mb-2">
                            {session.title}
                          </h3>
                          <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3 text-brand/70" />
                              {session.stage}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Mic2 className="h-3 w-3 text-brand/70" />
                              {session.speaker}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.2}>
            <p className="mt-6 text-xs text-muted-foreground italic">
              Illustrative schedule. Sessions, times, and speakers are
              provisional and will be confirmed closer to the event.
            </p>
          </Reveal>
        </div>
      </section>

      <Speakers />
      <FinalCTA />
    </>
  );
}

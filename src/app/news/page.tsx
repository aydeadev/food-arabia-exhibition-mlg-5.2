import { PageHeader } from "@/components/site/page-header";
import { News } from "@/components/site/news";
import { NewsletterSection } from "@/components/site/newsletter-section";

export const metadata = {
  title: "News & Insights — Food Arabia Exhibition",
  description:
    "Updates on exhibitor recruitment, programme announcements, and market insights from Food Arabia 2026.",
};

export default function NewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="News & Insights"
        title="Updates from Food Arabia"
        description="Event announcements, exhibitor news, programme updates, and industry insights from the Food Arabia team."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "News" }]}
      />
      <News />
      <NewsletterSection />
    </>
  );
}

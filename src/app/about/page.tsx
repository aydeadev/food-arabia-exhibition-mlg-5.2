import { PageHeader } from "@/components/site/page-header";
import { About } from "@/components/site/about";
import { FinalCTA } from "@/components/site/final-cta";

export const metadata = {
  title: "About — Food Arabia Exhibition",
  description:
    "Food Arabia Exhibition is a focused B2B platform for the food, beverage, processing, and packaging ecosystem. Learn about our mission, vision, and values.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Food Arabia"
        title="A serious international trade platform"
        description="Food Arabia Exhibition is built as a focused B2B platform for the food, beverage, processing, and packaging ecosystem."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />
      <About />
      <FinalCTA />
    </>
  );
}

import { PageHeader } from "@/components/site/page-header";
import {
  ProgrammePreview,
  BrochureBanner,
} from "@/components/site/programme-preview";
import { Speakers } from "@/components/site/speakers";
import { FinalCTA } from "@/components/site/final-cta";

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
        </div>
      </section>

      <ProgrammePreview />
      <BrochureBanner />
      <Speakers />
      <FinalCTA />
    </>
  );
}

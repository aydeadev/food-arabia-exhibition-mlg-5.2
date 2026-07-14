"use client";

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { HelpCircle, Users, Briefcase, ArrowRight } from "lucide-react";
import { visitorFaq, exhibitorFaq } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";

export function Faq() {
  const { openModal } = useUI();
  return (
    <section id="faq" className="py-20 md:py-28 bg-secondary/50 scroll-mt-32">
      <div className="mx-auto max-w-frame container-px">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Everything you need to know"
          description="Practical answers for visitors and exhibitors. Can't find what you're looking for? Contact the team directly."
        />

        <div className="mt-12 max-w-3xl mx-auto">
          <Tabs defaultValue="visitor" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="visitor" className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" />
                For Visitors
              </TabsTrigger>
              <TabsTrigger value="exhibitor" className="flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5" />
                For Exhibitors
              </TabsTrigger>
            </TabsList>

            <TabsContent value="visitor">
              <Accordion type="single" collapsible className="space-y-2">
                {visitorFaq.map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`v-${i}`}
                    className="rounded-lg border border-border bg-card px-4 data-[state=open]:border-brand/40 data-[state=open]:shadow-sm transition-all"
                  >
                    <AccordionTrigger className="text-left text-sm font-semibold text-ink hover:no-underline py-4">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>

            <TabsContent value="exhibitor">
              <Accordion type="single" collapsible className="space-y-2">
                {exhibitorFaq.map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`e-${i}`}
                    className="rounded-lg border border-border bg-card px-4 data-[state=open]:border-brand/40 data-[state=open]:shadow-sm transition-all"
                  >
                    <AccordionTrigger className="text-left text-sm font-semibold text-ink hover:no-underline py-4">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
          </Tabs>
        </div>

        {/* Contact CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <HelpCircle className="h-4 w-4 text-brand" />
            Still have questions?
          </div>
          <Button
            onClick={() => openModal("contact")}
            className="bg-brand text-white hover:bg-brand-dark font-semibold"
          >
            Contact the team
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

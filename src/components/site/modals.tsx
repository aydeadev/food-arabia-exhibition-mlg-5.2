"use client";

import * as React from "react";
import { useUI } from "@/components/site/ui-provider";
import { VisitorModal } from "@/components/site/forms/visitor-modal";
import { ExhibitorModal } from "@/components/site/forms/exhibitor-modal";
import { ContactModal } from "@/components/site/forms/contact-modal";
import { BrochureModal } from "@/components/site/forms/brochure-modal";

export function Modals() {
  const { activeModal, closeModal } = useUI();
  return (
    <>
      <VisitorModal open={activeModal === "visitor"} onClose={closeModal} />
      <ExhibitorModal open={activeModal === "exhibitor"} onClose={closeModal} />
      <ContactModal open={activeModal === "contact"} onClose={closeModal} />
      <BrochureModal open={activeModal === "brochure"} onClose={closeModal} />
    </>
  );
}

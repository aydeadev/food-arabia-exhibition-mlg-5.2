"use client";

import * as React from "react";
import { useUI } from "@/components/site/ui-provider";
import { VisitorModal } from "@/components/site/forms/visitor-modal";
import { ExhibitorModal } from "@/components/site/forms/exhibitor-modal";
import { ContactModal } from "@/components/site/forms/contact-modal";
import { BrochureModal } from "@/components/site/forms/brochure-modal";
import { SectorModal } from "@/components/site/forms/sector-modal";
import { ExhibitorDirectoryModal } from "@/components/site/forms/exhibitor-directory-modal";
import { NewsArticleModal } from "@/components/site/forms/news-article-modal";
import { ProgrammeModal } from "@/components/site/forms/programme-modal";
import { AdminDashboardModal } from "@/components/site/forms/admin-dashboard-modal";
import { FloorPlanModal } from "@/components/site/forms/floor-plan-modal";
import { ExhibitorProfileModal } from "@/components/site/forms/exhibitor-profile-modal";
import { SpeakerModal } from "@/components/site/forms/speaker-modal";
import { GalleryModal } from "@/components/site/forms/gallery-modal";

export function Modals() {
  const { activeModal, closeModal } = useUI();
  const kind = activeModal.kind;
  return (
    <>
      <VisitorModal open={kind === "visitor"} onClose={closeModal} />
      <ExhibitorModal open={kind === "exhibitor"} onClose={closeModal} />
      <ContactModal open={kind === "contact"} onClose={closeModal} />
      <BrochureModal open={kind === "brochure"} onClose={closeModal} />
      <SectorModal
        open={kind === "sector"}
        sectorId={activeModal.payload}
        onClose={closeModal}
      />
      <ExhibitorDirectoryModal
        open={kind === "exhibitor-directory"}
        onClose={closeModal}
      />
      <ExhibitorProfileModal
        open={kind === "exhibitor-profile"}
        exhibitorId={activeModal.payload}
        onClose={closeModal}
      />
      <NewsArticleModal
        open={kind === "news"}
        newsId={activeModal.payload}
        onClose={closeModal}
      />
      <ProgrammeModal open={kind === "programme"} onClose={closeModal} />
      <AdminDashboardModal open={kind === "admin"} onClose={closeModal} />
      <FloorPlanModal open={kind === "floor-plan"} onClose={closeModal} />
      <SpeakerModal
        open={kind === "speaker"}
        speakerId={activeModal.payload}
        onClose={closeModal}
      />
      <GalleryModal open={kind === "gallery"} onClose={closeModal} />
    </>
  );
}

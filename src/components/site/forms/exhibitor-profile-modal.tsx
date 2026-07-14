"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Building2,
  Package,
  Globe,
  Mail,
  Calendar,
  Tag,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { exhibitorProfiles, sampleExhibitors } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";

export function ExhibitorProfileModal({
  open,
  exhibitorId,
  onClose,
}: {
  open: boolean;
  exhibitorId?: string;
  onClose: () => void;
}) {
  const { openModal } = useUI();
  const exhibitor = React.useMemo(
    () => sampleExhibitors.find((e) => e.id === exhibitorId),
    [exhibitorId]
  );
  const profile = exhibitorId ? exhibitorProfiles[exhibitorId] : undefined;

  return (
    <Dialog open={open && !!exhibitor} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="sm:max-w-[600px] max-h-[92vh] overflow-y-auto scroll-area-custom"
        aria-describedby={undefined}
      >
        {exhibitor && (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <span className="h-px w-6 bg-brand" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Exhibitor Profile
                </span>
              </div>
              <DialogTitle className="font-display text-2xl font-bold text-ink flex items-center gap-3">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Building2 className="h-5 w-5" />
                </span>
                {exhibitor.name}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {profile ? profile.description : exhibitor.description}
              </DialogDescription>
            </DialogHeader>

            {/* Quick facts */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
              <FactCard icon={MapPin} label="Country" value={exhibitor.country} />
              <FactCard icon={Package} label="Sector" value={exhibitor.sector.split(",")[0]} />
              <FactCard icon={Building2} label="Stand" value={exhibitor.stand} />
              {profile && <FactCard icon={Calendar} label="Established" value={profile.established} />}
            </div>

            {profile && (
              <>
                {/* Products */}
                <div className="mt-6">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-3 flex items-center gap-1.5">
                    <Package className="h-3.5 w-3.5 text-brand" />
                    Key Products
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {profile.products.map((p) => (
                      <div
                        key={p}
                        className="flex items-start gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-ink/85"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-brand flex-shrink-0 mt-1.5" />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="mt-5">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-3 flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5 text-brand" />
                    Certifications & Capabilities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact */}
                <div className="mt-5 rounded-lg bg-secondary/60 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-ink">
                    <Globe className="h-4 w-4 text-brand" />
                    <a
                      href={profile.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-brand inline-flex items-center gap-1"
                    >
                      Visit website <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-ink">
                    <Mail className="h-4 w-4 text-brand" />
                    <a href={`mailto:${profile.contactEmail}`} className="hover:text-brand">
                      {profile.contactEmail}
                    </a>
                  </div>
                </div>
              </>
            )}

            {/* CTAs */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                variant="outline"
                onClick={onClose}
                className="sm:flex-1 border-border text-ink hover:bg-muted font-medium"
              >
                Close
              </Button>
              <Button
                onClick={() => openModal("exhibitor")}
                className="sm:flex-1 bg-brand text-white hover:bg-brand-dark font-semibold"
              >
                Book a stand nearby
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function FactCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-3">
      <div className="flex items-center gap-1 mb-1 text-muted-foreground">
        <Icon className="h-3 w-3 text-brand" />
        <span className="text-[9px] font-semibold uppercase tracking-wide">{label}</span>
      </div>
      <div className="text-sm font-medium text-ink leading-tight">{value}</div>
    </div>
  );
}

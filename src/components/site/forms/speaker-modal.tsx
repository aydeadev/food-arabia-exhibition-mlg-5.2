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
  Mic2,
  Building2,
  Calendar,
  Clock,
  MapPin,
  Award,
  ArrowRight,
} from "lucide-react";
import { speakerBios, featuredSpeakers, programmeThemes } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { cn } from "@/lib/utils";

const avatarGradients = [
  "from-amber-600 to-red-700",
  "from-blue-600 to-indigo-700",
  "from-emerald-600 to-teal-700",
  "from-rose-600 to-pink-700",
  "from-violet-600 to-purple-700",
  "from-orange-600 to-amber-700",
] as const;

export function SpeakerModal({
  open,
  speakerId,
  onClose,
}: {
  open: boolean;
  speakerId?: string;
  onClose: () => void;
}) {
  const { openModal } = useUI();
  const speaker = React.useMemo(
    () => featuredSpeakers.find((s) => s.id === speakerId),
    [speakerId]
  );
  const bio = speakerId ? speakerBios[speakerId] : undefined;
  const gradientIndex = speakerId
    ? featuredSpeakers.findIndex((s) => s.id === speakerId)
    : 0;
  const gradient = avatarGradients[gradientIndex % avatarGradients.length];
  const theme = bio ? programmeThemes.find((t) => t.id === bio.theme) : undefined;

  return (
    <Dialog open={open && !!speaker} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="sm:max-w-[560px] max-h-[92vh] overflow-y-auto scroll-area-custom"
        aria-describedby={undefined}
      >
        {speaker && bio && (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <span className="h-px w-6 bg-brand" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Speaker Profile
                </span>
              </div>
              <DialogTitle className="sr-only">{speaker.name}</DialogTitle>
            </DialogHeader>

            {/* Speaker header */}
            <div className="flex items-start gap-4">
              <div
                className={cn(
                  "flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white font-display font-bold text-2xl shadow-md",
                  gradient
                )}
              >
                {speaker.initials}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-xl font-bold text-ink leading-tight">
                  {speaker.name}
                </h2>
                <p className="text-sm text-brand font-medium mt-0.5">{speaker.role}</p>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                  <Building2 className="h-3 w-3" />
                  <span className="truncate">{speaker.organization}</span>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="mt-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-2">
                Biography
              </h3>
              <p className="text-sm text-ink/85 leading-relaxed">{bio.bio}</p>
            </div>

            {/* Credentials */}
            <div className="mt-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-3 flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-brand" />
                Credentials
              </h3>
              <div className="space-y-2">
                {bio.credentials.map((c) => (
                  <div
                    key={c}
                    className="flex items-start gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-ink/85"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand flex-shrink-0 mt-1.5" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Session info */}
            <div className="mt-5 rounded-lg bg-ink text-white p-5">
              <div className="flex items-center gap-1.5 text-white/60 text-xs mb-2">
                <Mic2 className="h-3.5 w-3.5 text-brand" />
                <span className="uppercase tracking-[0.16em] font-semibold">
                  Session at Food Arabia
                </span>
              </div>
              <h4 className="font-display font-semibold text-white text-sm leading-snug mb-3">
                {bio.topic}
              </h4>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-1 text-white/50 mb-0.5">
                    <Calendar className="h-3 w-3" />
                    Day
                  </div>
                  <div className="text-white font-medium">{bio.session.day}</div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-white/50 mb-0.5">
                    <Clock className="h-3 w-3" />
                    Time
                  </div>
                  <div className="text-white font-medium">{bio.session.time}</div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-white/50 mb-0.5">
                    <MapPin className="h-3 w-3" />
                    Stage
                  </div>
                  <div className="text-white font-medium">{bio.session.stage}</div>
                </div>
              </div>
              {theme && (
                <span className="mt-3 inline-block rounded-full bg-brand/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand">
                  {theme.name}
                </span>
              )}
            </div>

            {/* CTA */}
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="sm:flex-1 border-border text-ink hover:bg-muted font-medium"
              >
                Close
              </Button>
              <Button
                onClick={() => openModal("programme")}
                className="sm:flex-1 bg-brand text-white hover:bg-brand-dark font-semibold"
              >
                View full programme
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

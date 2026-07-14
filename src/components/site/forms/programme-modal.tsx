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
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Clock, MapPin, Mic2, Info, ArrowRight } from "lucide-react";
import { programmeSchedule, programmeThemes } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { cn } from "@/lib/utils";

export function ProgrammeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { openModal } = useUI();
  const [activeDay, setActiveDay] = React.useState("day-1");

  const daySessions = programmeSchedule.sessions.filter(
    (s) => s.day === activeDay
  );

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="sm:max-w-[760px] max-h-[92vh] overflow-hidden flex flex-col"
        aria-describedby={undefined}
      >
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <span className="h-px w-6 bg-brand" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
              Conference Programme
            </span>
          </div>
          <DialogTitle className="font-display text-2xl font-bold text-ink">
            Three days of industry insight
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            An illustrative preview of the conference schedule. The full
            programme with confirmed speakers will be published closer to the
            event.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeDay} onValueChange={setActiveDay} className="mt-2">
          <TabsList className="grid grid-cols-3 w-full">
            {programmeSchedule.days.map((day) => (
              <TabsTrigger key={day.id} value={day.id} className="flex flex-col items-center gap-0.5 py-2 h-auto">
                <span className="text-xs font-semibold">{day.label}</span>
                <span className="text-[10px] text-muted-foreground">{day.date}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {programmeSchedule.days.map((day) => (
            <TabsContent key={day.id} value={day.id} className="mt-3">
              <div className="mb-3 rounded-lg bg-secondary/60 px-4 py-2.5 text-xs text-muted-foreground">
                <span className="font-semibold text-ink">Theme of the day:</span>{" "}
                {day.theme}
              </div>
              <div className="max-h-[50vh] overflow-y-auto scroll-area-custom space-y-2 pr-1">
                {programmeSchedule.sessions
                  .filter((s) => s.day === day.id)
                  .map((session, i) => {
                    const theme = programmeThemes.find(
                      (t) => t.id === session.theme
                    );
                    const isBreak = session.format === "Networking";
                    return (
                      <div
                        key={i}
                        className={cn(
                          "rounded-lg border p-3.5",
                          isBreak
                            ? "border-dashed border-border bg-muted/30"
                            : "border-border bg-card hover:border-brand/30 transition-colors"
                        )}
                      >
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-16 text-right">
                            <div className="text-sm font-bold text-brand tabular-nums">
                              {session.time}
                            </div>
                            <div className="text-[10px] text-muted-foreground tabular-nums">
                              {session.endTime}
                            </div>
                          </div>
                          <div className="flex-1 min-w-0 border-l border-border pl-3">
                            <div className="flex items-start justify-between gap-2 flex-wrap">
                              <h4
                                className={cn(
                                  "text-sm font-semibold leading-snug",
                                  isBreak ? "text-muted-foreground" : "text-ink"
                                )}
                              >
                                {session.title}
                              </h4>
                              <span className="flex-shrink-0 rounded bg-brand/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-brand">
                                {session.format}
                              </span>
                            </div>
                            <div className="mt-1.5 flex items-center gap-3 text-[11px] text-muted-foreground flex-wrap">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3 text-brand/70" />
                                {session.stage}
                              </span>
                              {!isBreak && (
                                <span className="flex items-center gap-1">
                                  <Mic2 className="h-3 w-3 text-brand/70" />
                                  {session.speaker}
                                </span>
                              )}
                              {theme && (
                                <span className="text-muted-foreground/70">
                                  {theme.name}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-3 pt-3 border-t border-border flex items-start gap-2">
          <Info className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0 mt-0.5" />
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Schedule is illustrative and subject to change. Confirmed sessions
            and speakers will be announced in the lead-up to the event.
          </p>
        </div>

        <div className="mt-3 flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="sm:flex-1 border-border text-ink hover:bg-muted font-medium"
          >
            Close
          </Button>
          <Button
            onClick={() => openModal("visitor")}
            className="sm:flex-1 bg-brand text-white hover:bg-brand-dark font-semibold"
          >
            Register to attend
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

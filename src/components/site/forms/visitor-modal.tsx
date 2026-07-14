"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, Loader2, Ticket } from "lucide-react";
import { siteConfig, sectors } from "@/lib/content";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(6, "Please enter a valid phone number"),
  company: z.string().optional(),
  jobTitle: z.string().optional(),
  country: z.string().min(2, "Please select your country"),
});
type FormValues = z.infer<typeof schema>;

const countries = [
  "Algeria", "Morocco", "Tunisia", "Egypt", "Saudi Arabia", "United Arab Emirates",
  "Qatar", "Kuwait", "Bahrain", "Oman", "Jordan", "Lebanon", "Turkey",
  "France", "Italy", "Spain", "Germany", "Netherlands", "United Kingdom",
  "Brazil", "India", "China", "United States", "Other",
];

export function VisitorModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [submitting, setSubmitting] = React.useState(false);
  const [success, setSuccess] = React.useState<{ ticketCode: string } | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: "", email: "", phone: "", company: "", jobTitle: "", country: "" },
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/visitor-registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, language: "en" }),
      });
      const data = await res.json();
      if (data.ok) {
        setSuccess({ ticketCode: data.ticketCode });
      } else {
        const errs = data.errors;
        if (errs) {
          Object.entries(errs).forEach(([k, v]) => {
            if (Array.isArray(v) && v.length) form.setError(k as keyof FormValues, { message: v[0] as string });
          });
        }
      }
    } catch {
      form.setError("root", { message: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    form.reset();
    setSuccess(null);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        className="sm:max-w-[560px] max-h-[92vh] overflow-y-auto scroll-area-custom"
        aria-describedby={undefined}
      >
        {success ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand/10">
              <CheckCircle2 className="h-8 w-8 text-brand" />
            </div>
            <DialogTitle className="font-display text-2xl font-bold text-ink mb-2">
              You&apos;re registered
            </DialogTitle>
            <DialogDescription className="text-base text-muted-foreground mb-5">
              Your visitor entry ticket has been generated. A confirmation email
              with your PDF ticket has been sent.
            </DialogDescription>
            <div className="mx-auto max-w-xs rounded-xl border border-border bg-secondary/50 p-4 mb-5">
              <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-1">
                Your ticket code
              </div>
              <div className="flex items-center justify-center gap-2">
                <Ticket className="h-5 w-5 text-brand" />
                <span className="font-display text-xl font-bold text-ink tabular-nums tracking-wider">
                  {success.ticketCode}
                </span>
              </div>
              <div className="mt-2 text-[11px] text-muted-foreground">
                Present this code (or the QR in your ticket email) at the entry desk.
              </div>
            </div>
            <Button onClick={handleClose} className="bg-brand text-white hover:bg-brand-dark font-semibold">
              Done
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <span className="h-px w-6 bg-brand" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Visitor Registration
                </span>
              </div>
              <DialogTitle className="font-display text-2xl font-bold text-ink">
                Register to visit Food Arabia
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {siteConfig.eventDate} · {siteConfig.venue}. Free for trade &amp;
                industry professionals.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-2">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full name" required error={form.formState.errors.fullName?.message}>
                  <Input {...form.register("fullName")} placeholder="Your full name" />
                </Field>
                <Field label="Email" required error={form.formState.errors.email?.message}>
                  <Input type="email" {...form.register("email")} placeholder="you@company.com" />
                </Field>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Phone" required error={form.formState.errors.phone?.message}>
                  <Input {...form.register("phone")} placeholder="+213 ..." />
                </Field>
                <Field label="Country" required error={form.formState.errors.country?.message}>
                  <Select onValueChange={(v) => form.setValue("country", v)}>
                    <SelectTrigger><SelectValue placeholder="Select country" /></SelectTrigger>
                    <SelectContent>
                      {countries.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Company" error={form.formState.errors.company?.message}>
                  <Input {...form.register("company")} placeholder="Company name" />
                </Field>
                <Field label="Job title" error={form.formState.errors.jobTitle?.message}>
                  <Input {...form.register("jobTitle")} placeholder="Role" />
                </Field>
              </div>

              {form.formState.errors.root && (
                <p className="text-sm text-destructive">{form.formState.errors.root.message}</p>
              )}

              <div className="rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground leading-relaxed">
                By registering you agree to receive your entry ticket and event
                updates from Food Arabia. Your ticket is non-transferable. Access
                is restricted to trade &amp; industry professionals.
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                <Button type="button" variant="outline" onClick={handleClose} className="sm:flex-1">
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="sm:flex-1 bg-brand text-white hover:bg-brand-dark font-semibold"
                >
                  {submitting ? (
                    <><Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> Registering…</>
                  ) : (
                    <>Register &amp; get ticket</>
                  )}
                </Button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-ink">
        {label} {required && <span className="text-brand">*</span>}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

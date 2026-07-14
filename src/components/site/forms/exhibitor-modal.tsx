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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckCircle2, Loader2, ShieldCheck, Clock, Mail } from "lucide-react";
import { siteConfig, sectors } from "@/lib/content";

const schema = z.object({
  firstName: z.string().min(2, "Required"),
  lastName: z.string().min(2, "Required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(6, "Please enter a valid phone number"),
  company: z.string().min(2, "Required"),
  jobTitle: z.string().optional(),
  country: z.string().min(2, "Required"),
  website: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  targetSector: z.string().min(2, "Please select a sector"),
  standType: z.enum(["space-only", "shell-scheme", "pavilion"]),
  standArea: z.string().optional(),
  message: z.string().max(2000).optional(),
});
type FormValues = z.infer<typeof schema>;

const countries = [
  "Algeria", "Morocco", "Tunisia", "Egypt", "Saudi Arabia", "United Arab Emirates",
  "Qatar", "Kuwait", "Turkey", "France", "Italy", "Spain", "Germany",
  "Netherlands", "Brazil", "India", "China", "Other",
];

export function ExhibitorModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [submitting, setSubmitting] = React.useState(false);
  const [success, setSuccess] = React.useState<{ reference: string } | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "", lastName: "", email: "", phone: "", company: "", jobTitle: "",
      country: "", website: "", targetSector: "", standType: "space-only",
      standArea: "", message: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/exhibitor-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (data.ok) {
        setSuccess({ reference: data.reference });
      } else if (data.errors) {
        Object.entries(data.errors).forEach(([k, v]) => {
          if (Array.isArray(v) && v.length)
            form.setError(k as keyof FormValues, { message: v[0] as string });
        });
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
        className="sm:max-w-[640px] max-h-[92vh] overflow-y-auto scroll-area-custom"
        aria-describedby={undefined}
      >
        {success ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand/10">
              <CheckCircle2 className="h-8 w-8 text-brand" />
            </div>
            <DialogTitle className="font-display text-2xl font-bold text-ink mb-2">
              Enquiry received
            </DialogTitle>
            <DialogDescription className="text-base text-muted-foreground mb-5">
              A member of the exhibition team will contact you within 2 business
              days to discuss stand availability and next steps.
            </DialogDescription>
            <div className="mx-auto max-w-xs rounded-xl border border-border bg-secondary/50 p-4 mb-5">
              <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-1">
                Your reference
              </div>
              <div className="font-display text-xl font-bold text-ink tabular-nums tracking-wider">
                {success.reference}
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
                  Exhibitor Booking
                </span>
              </div>
              <DialogTitle className="font-display text-2xl font-bold text-ink">
                Book a stand at Food Arabia
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Submit your enquiry and our team will respond with stand options,
                pricing, and availability.
              </DialogDescription>
            </DialogHeader>

            {/* Trust cues */}
            <div className="grid grid-cols-3 gap-2 rounded-lg border border-border bg-secondary/40 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-brand" /> 2-day response
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-brand" /> No commitment
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <Mail className="h-3.5 w-3.5 text-brand" /> {siteConfig.email}
              </div>
            </div>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-2">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="First name" required error={form.formState.errors.firstName?.message}>
                  <Input {...form.register("firstName")} placeholder="First name" />
                </Field>
                <Field label="Last name" required error={form.formState.errors.lastName?.message}>
                  <Input {...form.register("lastName")} placeholder="Last name" />
                </Field>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Email" required error={form.formState.errors.email?.message}>
                  <Input type="email" {...form.register("email")} placeholder="you@company.com" />
                </Field>
                <Field label="Phone" required error={form.formState.errors.phone?.message}>
                  <Input {...form.register("phone")} placeholder="+213 ..." />
                </Field>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Company" required error={form.formState.errors.company?.message}>
                  <Input {...form.register("company")} placeholder="Company name" />
                </Field>
                <Field label="Job title" error={form.formState.errors.jobTitle?.message}>
                  <Input {...form.register("jobTitle")} placeholder="Role" />
                </Field>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Country" required error={form.formState.errors.country?.message}>
                  <Select onValueChange={(v) => form.setValue("country", v)}>
                    <SelectTrigger><SelectValue placeholder="Select country" /></SelectTrigger>
                    <SelectContent>
                      {countries.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Website" error={form.formState.errors.website?.message}>
                  <Input {...form.register("website")} placeholder="https://" />
                </Field>
              </div>

              <Field label="Target sector" required error={form.formState.errors.targetSector?.message}>
                <Select onValueChange={(v) => form.setValue("targetSector", v)}>
                  <SelectTrigger><SelectValue placeholder="Choose your sector" /></SelectTrigger>
                  <SelectContent>
                    {sectors.map((s) => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </Field>

              <Field label="Stand type" error={form.formState.errors.standType?.message}>
                <RadioGroup
                  defaultValue="space-only"
                  onValueChange={(v) => form.setValue("standType", v as FormValues["standType"])}
                  className="grid sm:grid-cols-3 gap-2"
                >
                  {[
                    { value: "space-only", label: "Space only", hint: "Raw space" },
                    { value: "shell-scheme", label: "Shell scheme", hint: "Pre-built stand" },
                    { value: "pavilion", label: "Pavilion", hint: "National pavilion" },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      htmlFor={`st-${opt.value}`}
                      className="flex cursor-pointer items-start gap-2 rounded-lg border border-border bg-card p-3 hover:border-brand/40 has-[:checked]:border-brand has-[:checked]:bg-brand/5 transition-colors"
                    >
                      <RadioGroupItem value={opt.value} id={`st-${opt.value}`} className="mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-ink">{opt.label}</div>
                        <div className="text-[11px] text-muted-foreground">{opt.hint}</div>
                      </div>
                    </label>
                  ))}
                </RadioGroup>
              </Field>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Desired stand area" error={form.formState.errors.standArea?.message}>
                  <Input {...form.register("standArea")} placeholder="e.g. 18 sqm" />
                </Field>
              </div>

              <Field label="Message / requirements" error={form.formState.errors.message?.message}>
                <Textarea
                  {...form.register("message")}
                  placeholder="Tell us about your products, goals, and any specific requirements."
                  rows={3}
                />
              </Field>

              {form.formState.errors.root && (
                <p className="text-sm text-destructive">{form.formState.errors.root.message}</p>
              )}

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
                    <><Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> Submitting…</>
                  ) : (
                    <>Submit enquiry</>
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

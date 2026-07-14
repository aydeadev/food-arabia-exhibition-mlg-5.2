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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckCircle2, Loader2, Download, FileText } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  company: z.string().optional(),
  country: z.string().optional(),
  type: z.enum(["exhibitor", "visitor"]),
});
type FormValues = z.infer<typeof schema>;

export function BrochureModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [submitting, setSubmitting] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", company: "", country: "", type: "exhibitor" },
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/brochure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (data.ok) setSuccess(true);
      else if (data.errors) {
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
    setSuccess(false);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        className="sm:max-w-[480px] max-h-[92vh] overflow-y-auto scroll-area-custom"
        aria-describedby={undefined}
      >
        {success ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand/10">
              <CheckCircle2 className="h-8 w-8 text-brand" />
            </div>
            <DialogTitle className="font-display text-2xl font-bold text-ink mb-2">
              Brochure on its way
            </DialogTitle>
            <DialogDescription className="text-base text-muted-foreground mb-5">
              The Food Arabia brochure download link has been sent to your email.
              Check your inbox shortly.
            </DialogDescription>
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
                  Download Brochure
                </span>
              </div>
              <DialogTitle className="font-display text-2xl font-bold text-ink flex items-center gap-2">
                <FileText className="h-6 w-6 text-brand" />
                Food Arabia Brochure
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Get the full event overview — sectors, stand options, programme,
                venue, and sponsorship packages.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-2">
              <Field label="Brochure type" error={form.formState.errors.type?.message}>
                <RadioGroup
                  defaultValue="exhibitor"
                  onValueChange={(v) => form.setValue("type", v as FormValues["type"])}
                  className="grid grid-cols-2 gap-2"
                >
                  {[
                    { value: "exhibitor", label: "Exhibitor brochure", hint: "Stand options, pricing" },
                    { value: "visitor", label: "Visitor guide", hint: "Plan your visit" },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      htmlFor={`bt-${opt.value}`}
                      className="flex cursor-pointer items-start gap-2 rounded-lg border border-border bg-card p-3 hover:border-brand/40 has-[:checked]:border-brand has-[:checked]:bg-brand/5 transition-colors"
                    >
                      <RadioGroupItem value={opt.value} id={`bt-${opt.value}`} className="mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-ink">{opt.label}</div>
                        <div className="text-[11px] text-muted-foreground">{opt.hint}</div>
                      </div>
                    </label>
                  ))}
                </RadioGroup>
              </Field>

              <Field label="Name" required error={form.formState.errors.name?.message}>
                <Input {...form.register("name")} placeholder="Your name" />
              </Field>
              <Field label="Email" required error={form.formState.errors.email?.message}>
                <Input type="email" {...form.register("email")} placeholder="you@company.com" />
              </Field>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Company" error={form.formState.errors.company?.message}>
                  <Input {...form.register("company")} placeholder="Company" />
                </Field>
                <Field label="Country" error={form.formState.errors.country?.message}>
                  <Input {...form.register("country")} placeholder="Country" />
                </Field>
              </div>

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
                    <><Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> Sending…</>
                  ) : (
                    <><Download className="mr-1.5 h-4 w-4" /> Get the brochure</>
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

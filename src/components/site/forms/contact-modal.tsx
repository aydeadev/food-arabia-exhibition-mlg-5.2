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
import { CheckCircle2, Loader2, Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/content";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  company: z.string().optional(),
  country: z.string().optional(),
  inquiryType: z.enum(["exhibitor", "visitor", "sponsorship", "media", "general"]),
  message: z.string().min(10, "Please enter a message (min 10 characters)"),
});
type FormValues = z.infer<typeof schema>;

export function ContactModal({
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
    defaultValues: { name: "", email: "", phone: "", company: "", country: "", inquiryType: "general", message: "" },
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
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
        className="sm:max-w-[560px] max-h-[92vh] overflow-y-auto scroll-area-custom"
        aria-describedby={undefined}
      >
        {success ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand/10">
              <CheckCircle2 className="h-8 w-8 text-brand" />
            </div>
            <DialogTitle className="font-display text-2xl font-bold text-ink mb-2">
              Message sent
            </DialogTitle>
            <DialogDescription className="text-base text-muted-foreground mb-5">
              Thank you for getting in touch. We&apos;ll respond to your enquiry shortly.
            </DialogDescription>
            <div className="mx-auto max-w-xs rounded-xl border border-border bg-secondary/50 p-4 mb-5">
              <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-1">
                Reference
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
                  Contact
                </span>
              </div>
              <DialogTitle className="font-display text-2xl font-bold text-ink">
                Contact the Food Arabia team
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Choose the right route so we can direct your enquiry quickly.
              </DialogDescription>
            </DialogHeader>

            {/* Direct contact details */}
            <div className="grid sm:grid-cols-3 gap-2 rounded-lg border border-border bg-secondary/40 p-3">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-brand">
                <Mail className="h-3.5 w-3.5 text-brand" /> Email
              </a>
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-brand">
                <Phone className="h-3.5 w-3.5 text-brand" /> Call
              </a>
              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-brand" /> {siteConfig.city}
              </div>
            </div>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-2">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Name" required error={form.formState.errors.name?.message}>
                  <Input {...form.register("name")} placeholder="Your name" />
                </Field>
                <Field label="Email" required error={form.formState.errors.email?.message}>
                  <Input type="email" {...form.register("email")} placeholder="you@company.com" />
                </Field>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Phone" error={form.formState.errors.phone?.message}>
                  <Input {...form.register("phone")} placeholder="+213 ..." />
                </Field>
                <Field label="Company" error={form.formState.errors.company?.message}>
                  <Input {...form.register("company")} placeholder="Company" />
                </Field>
              </div>
              <Field label="Inquiry type" error={form.formState.errors.inquiryType?.message}>
                <Select defaultValue="general" onValueChange={(v) => form.setValue("inquiryType", v as FormValues["inquiryType"])}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General enquiry</SelectItem>
                    <SelectItem value="exhibitor">Exhibiting</SelectItem>
                    <SelectItem value="visitor">Visiting</SelectItem>
                    <SelectItem value="sponsorship">Sponsorship / Partnership</SelectItem>
                    <SelectItem value="media">Media / Press</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Message" required error={form.formState.errors.message?.message}>
                <Textarea
                  {...form.register("message")}
                  placeholder="How can we help?"
                  rows={4}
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
                    <><Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> Sending…</>
                  ) : (
                    <>Send message</>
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

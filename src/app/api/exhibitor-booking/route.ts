import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { siteConfig } from "@/lib/content";
import { z } from "zod";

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
  standType: z.enum(["space-only", "shell-scheme", "pavilion"]).default("space-only"),
  standArea: z.string().optional(),
  message: z.string().max(2000).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    const data = parsed.data;

    const record = await db.exhibitorBooking.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        company: data.company,
        jobTitle: data.jobTitle || null,
        country: data.country,
        website: data.website || null,
        targetSector: data.targetSector,
        standType: data.standType,
        standArea: data.standArea || null,
        message: data.message || null,
        status: "new",
      },
    });

    console.log(
      `[exhibitor-booking] New enquiry #${record.id} from ${record.company} (${record.country}). ` +
        `Sector: ${record.targetSector}, stand: ${record.standType}. Organizers notified at ${siteConfig.email}.`
    );

    return NextResponse.json({
      ok: true,
      reference: record.id.slice(-8).toUpperCase(),
      message:
        "Your enquiry has been received. A member of the exhibition team will contact you within 2 business days.",
    });
  } catch (e) {
    console.error("[exhibitor-booking] error", e);
    return NextResponse.json(
      { ok: false, message: "Submission failed. Please try again." },
      { status: 500 }
    );
  }
}

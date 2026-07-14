import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  company: z.string().optional(),
  country: z.string().optional(),
  inquiryType: z
    .enum(["exhibitor", "visitor", "sponsorship", "media", "general"])
    .default("general"),
  message: z.string().min(10, "Please enter a message (min 10 characters)"),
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

    const record = await db.contactMessage.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        company: data.company || null,
        country: data.country || null,
        inquiryType: data.inquiryType,
        message: data.message,
        status: "new",
      },
    });

    console.log(
      `[contact] New ${record.inquiryType} message #${record.id} from ${record.email}`
    );

    return NextResponse.json({
      ok: true,
      reference: record.id.slice(-8).toUpperCase(),
      message: "Thank you. Your message has been received.",
    });
  } catch (e) {
    console.error("[contact] error", e);
    return NextResponse.json(
      { ok: false, message: "Submission failed. Please try again." },
      { status: 500 }
    );
  }
}

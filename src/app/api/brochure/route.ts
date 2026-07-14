import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Required"),
  email: z.string().email("Please enter a valid email"),
  company: z.string().optional(),
  country: z.string().optional(),
  type: z.enum(["exhibitor", "visitor"]).default("exhibitor"),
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

    await db.brochureRequest.create({
      data: {
        name: data.name,
        email: data.email,
        company: data.company || null,
        country: data.country || null,
        type: data.type,
      },
    });

    // In production: send the brochure PDF as an attachment.
    console.log(`[brochure] ${data.type} brochure requested by ${data.email}`);

    return NextResponse.json({
      ok: true,
      message: "Thank you. The brochure download link has been sent to your email.",
    });
  } catch (e) {
    console.error("[brochure] error", e);
    return NextResponse.json(
      { ok: false, message: "Request failed. Please try again." },
      { status: 500 }
    );
  }
}

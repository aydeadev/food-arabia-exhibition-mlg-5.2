import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

const schema = z.object({
  email: z.string().email("Please enter a valid email"),
  language: z.enum(["en", "fr", "ar"]).default("en"),
  source: z.string().default("footer"),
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

    // Upsert — don't fail if already subscribed
    const existing = await db.newsletterSubscriber.findUnique({
      where: { email: data.email },
    });
    if (existing) {
      return NextResponse.json({
        ok: true,
        message: "You're already subscribed.",
      });
    }

    await db.newsletterSubscriber.create({
      data: {
        email: data.email,
        language: data.language,
        source: data.source,
      },
    });

    return NextResponse.json({
      ok: true,
      message: "Subscribed. Thank you for joining the Food Arabia community.",
    });
  } catch (e) {
    console.error("[newsletter] error", e);
    return NextResponse.json(
      { ok: false, message: "Subscription failed. Please try again." },
      { status: 500 }
    );
  }
}

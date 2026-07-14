import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "foodarabia-admin";

function authorized(req: NextRequest): boolean {
  const auth = req.headers.get("authorization");
  if (auth && auth.startsWith("Bearer ")) {
    return auth.slice(7) === ADMIN_TOKEN;
  }
  return false;
}

const schema = z.object({
  ticketCode: z.string().min(5, "Valid ticket code required"),
  action: z.enum(["check-in", "check-out"]).default("check-in"),
});

export async function POST(req: NextRequest) {
  if (!authorized(req)) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { ticketCode, action } = parsed.data;
    const visitor = await db.visitorRegistration.findUnique({
      where: { ticketCode },
    });

    if (!visitor) {
      return NextResponse.json(
        { ok: false, message: "Ticket code not found" },
        { status: 404 }
      );
    }

    const updated = await db.visitorRegistration.update({
      where: { ticketCode },
      data: {
        checkedIn: action === "check-in",
        checkedInAt: action === "check-in" ? new Date() : null,
      },
    });

    return NextResponse.json({
      ok: true,
      visitor: {
        ticketCode: updated.ticketCode,
        fullName: updated.fullName,
        email: updated.email,
        checkedIn: updated.checkedIn,
        checkedInAt: updated.checkedInAt,
      },
    });
  } catch (e) {
    console.error("[admin/check-in] error", e);
    return NextResponse.json(
      { ok: false, message: "Check-in failed" },
      { status: 500 }
    );
  }
}

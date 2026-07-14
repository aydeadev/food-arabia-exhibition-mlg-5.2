import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "foodarabia-admin";

function authorized(req: NextRequest): boolean {
  const auth = req.headers.get("authorization");
  if (auth && auth.startsWith("Bearer ")) {
    return auth.slice(7) === ADMIN_TOKEN;
  }
  return false;
}

function escapeCsv(value: string | null | undefined): string {
  if (value == null) return "";
  const s = String(value);
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function toCsv(rows: (Record<string, string | null>)[], headers: string[]): string {
  const head = headers.join(",");
  const body = rows
    .map((r) => headers.map((h) => escapeCsv(r[h] ?? null)).join(","))
    .join("\n");
  return `${head}\n${body}`;
}

export async function GET(req: NextRequest) {
  if (!authorized(req)) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  const type = req.nextUrl.searchParams.get("type") || "visitors";

  let csv = "";
  let filename = "";

  if (type === "visitors") {
    const records = await db.visitorRegistration.findMany({
      orderBy: { createdAt: "desc" },
    });
    csv = toCsv(
      records.map((r) => ({
        ticketCode: r.ticketCode,
        fullName: r.fullName,
        email: r.email,
        phone: r.phone,
        company: r.company,
        jobTitle: r.jobTitle,
        country: r.country,
        language: r.language,
        checkedIn: r.checkedIn ? "yes" : "no",
        checkedInAt: r.checkedInAt?.toISOString() ?? "",
        createdAt: r.createdAt.toISOString(),
      })),
      ["ticketCode", "fullName", "email", "phone", "company", "jobTitle", "country", "language", "checkedIn", "checkedInAt", "createdAt"]
    );
    filename = `food-arabia-visitors-${new Date().toISOString().slice(0, 10)}.csv`;
  } else if (type === "exhibitors") {
    const records = await db.exhibitorBooking.findMany({
      orderBy: { createdAt: "desc" },
    });
    csv = toCsv(
      records.map((r) => ({
        id: r.id.slice(-8).toUpperCase(),
        firstName: r.firstName,
        lastName: r.lastName,
        email: r.email,
        phone: r.phone,
        company: r.company,
        jobTitle: r.jobTitle,
        country: r.country,
        website: r.website,
        targetSector: r.targetSector,
        standType: r.standType,
        standArea: r.standArea,
        message: r.message,
        status: r.status,
        createdAt: r.createdAt.toISOString(),
      })),
      ["id", "firstName", "lastName", "email", "phone", "company", "jobTitle", "country", "website", "targetSector", "standType", "standArea", "message", "status", "createdAt"]
    );
    filename = `food-arabia-exhibitors-${new Date().toISOString().slice(0, 10)}.csv`;
  } else if (type === "subscribers") {
    const records = await db.newsletterSubscriber.findMany({
      orderBy: { createdAt: "desc" },
    });
    csv = toCsv(
      records.map((r) => ({
        email: r.email,
        language: r.language,
        source: r.source,
        createdAt: r.createdAt.toISOString(),
      })),
      ["email", "language", "source", "createdAt"]
    );
    filename = `food-arabia-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
  } else {
    return NextResponse.json({ ok: false, message: "Invalid export type" }, { status: 400 });
  }

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}

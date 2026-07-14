import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// Simple token gate — in production use NextAuth or a real session.
// The token is read from the ADMIN_TOKEN env var (defaults to "foodarabia-admin").
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "foodarabia-admin";

function authorized(req: NextRequest): boolean {
  const auth = req.headers.get("authorization");
  if (auth && auth.startsWith("Bearer ")) {
    return auth.slice(7) === ADMIN_TOKEN;
  }
  const cookie = req.headers.get("cookie") || "";
  return cookie.includes(`admin_token=${ADMIN_TOKEN}`);
}

export async function GET(req: NextRequest) {
  if (!authorized(req)) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  const [
    visitors,
    exhibitors,
    messages,
    subscribers,
    brochures,
    recentVisitors,
    recentExhibitors,
  ] = await Promise.all([
    db.visitorRegistration.count(),
    db.exhibitorBooking.count(),
    db.contactMessage.count(),
    db.newsletterSubscriber.count(),
    db.brochureRequest.count(),
    db.visitorRegistration.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      select: {
        id: true,
        fullName: true,
        email: true,
        country: true,
        company: true,
        ticketCode: true,
        createdAt: true,
        checkedIn: true,
      },
    }),
    db.exhibitorBooking.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        company: true,
        country: true,
        targetSector: true,
        standType: true,
        status: true,
        createdAt: true,
      },
    }),
  ]);

  // Status breakdowns for exhibitors
  const exhibitorStatuses = await db.exhibitorBooking.groupBy({
    by: ["status"],
    _count: true,
  });

  // Top countries for visitors
  const visitorCountries = await db.visitorRegistration.groupBy({
    by: ["country"],
    _count: true,
    orderBy: { _count: { country: "desc" } },
    take: 8,
  });

  // Top sectors for exhibitors
  const exhibitorSectors = await db.exhibitorBooking.groupBy({
    by: ["targetSector"],
    _count: true,
    orderBy: { _count: { targetSector: "desc" } },
    take: 8,
  });

  return NextResponse.json({
    ok: true,
    stats: {
      visitors,
      exhibitors,
      messages,
      subscribers,
      brochures,
    },
    breakdowns: {
      exhibitorStatuses: exhibitorStatuses.map((s) => ({ status: s.status, count: s._count })),
      visitorCountries: visitorCountries.map((c) => ({ country: c.country, count: c._count })),
      exhibitorSectors: exhibitorSectors.map((s) => ({ sector: s.targetSector, count: s._count })),
    },
    recent: {
      visitors: recentVisitors,
      exhibitors: recentExhibitors,
    },
  });
}

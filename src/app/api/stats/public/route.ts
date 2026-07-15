import { NextResponse } from "next/server";
import { db } from "@/lib/db";

/**
 * Public stats endpoint — returns aggregate counts for display on the site.
 * No auth required (no PII exposed, just counts).
 * Used by the live registration counter badge.
 */
export async function GET() {
  try {
    const [visitors, exhibitors, countries, subscribers] = await Promise.all([
      db.visitorRegistration.count(),
      db.exhibitorBooking.count({ where: { status: { not: "declined" } } }),
      db.visitorRegistration.groupBy({
        by: ["country"],
        _count: true,
      }),
      db.newsletterSubscriber.count(),
    ]);

    return NextResponse.json({
      ok: true,
      stats: {
        registeredVisitors: visitors,
        exhibitorEnquiries: exhibitors,
        visitorCountries: countries.length,
        newsletterSubscribers: subscribers,
      },
      // Cache for 60 seconds on the client
      cachedAt: new Date().toISOString(),
    });
  } catch (e) {
    console.error("[stats/public] error", e);
    return NextResponse.json(
      { ok: false, message: "Failed to load stats" },
      { status: 500 }
    );
  }
}

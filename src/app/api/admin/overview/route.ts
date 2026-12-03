import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { verifyAdminRequest } from "@/lib/security/auth-guard";

export async function GET(req: NextRequest) {
  const auth = await verifyAdminRequest(req, ["admin", "editor"]);
  if (!auth.actor) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const [eventsSnap, rsvpsSnap, appsSnap, membersSnap, partnersSnap, logsSnap] =
    await Promise.all([
      db.collection("events").get(),
      db.collection("rsvps").get(),
      db.collection("applications").where("status", "==", "pending").get(),
      db.collection("members").where("status", "==", "active").get(),
      db.collection("partnerships").where("status", "==", "new").get(),
      db.collection("audit_logs").orderBy("createdAt", "desc").limit(10).get(),
    ]);

  return NextResponse.json({
    kpis: {
      totalEvents: eventsSnap.size,
      totalRsvps: rsvpsSnap.size,
      pendingApplications: appsSnap.size,
      activeSubscribers: membersSnap.size,
      newPartnerships: partnersSnap.size,
    },
    recentLogs: logsSnap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      createdAt: d.data().createdAt?.toDate?.()?.toISOString?.() || null,
    })),
  });
}

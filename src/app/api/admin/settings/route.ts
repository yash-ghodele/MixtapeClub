import { FieldValue } from "firebase-admin/firestore";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { SEED_SITE_SETTINGS } from "@/lib/data/seed";
import { getAdminDb } from "@/lib/firebase/admin";
import { writeAuditLog } from "@/lib/security/audit";
import { verifyAdminRequest } from "@/lib/security/auth-guard";

export async function GET(req: NextRequest) {
  const auth = await verifyAdminRequest(req, ["admin"]);
  if (!auth.actor) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const [settingsSnap, partnersSnap, logsSnap] = await Promise.all([
    db.collection("site_settings").doc("public").get(),
    db.collection("partnerships").orderBy("createdAt", "desc").get(),
    db.collection("audit_logs").orderBy("createdAt", "desc").limit(30).get(),
  ]);

  return NextResponse.json({
    settings: settingsSnap.exists
      ? { ...SEED_SITE_SETTINGS, ...settingsSnap.data() }
      : SEED_SITE_SETTINGS,
    partnerships: partnersSnap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      createdAt: d.data().createdAt?.toDate?.()?.toISOString?.() || null,
    })),
    auditLogs: logsSnap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      createdAt: d.data().createdAt?.toDate?.()?.toISOString?.() || null,
    })),
  });
}

export async function PATCH(req: NextRequest) {
  const auth = await verifyAdminRequest(req, ["admin"]);
  if (!auth.actor) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const body = (await req.json()) as {
    settings?: Record<string, unknown>;
    partnershipId?: string;
    partnershipStatus?: "new" | "contacted" | "in_discussion" | "closed";
  };

  if (body.partnershipId && body.partnershipStatus) {
    await db
      .collection("partnerships")
      .doc(body.partnershipId)
      .update({ status: body.partnershipStatus });
    await writeAuditLog({
      actor: auth.actor,
      action: "settings.update",
      targetCollection: "partnerships",
      targetId: body.partnershipId,
      summary: `Updated partnership ${body.partnershipId} -> ${body.partnershipStatus}`,
    });
    return NextResponse.json({ success: true });
  }

  if (body.settings) {
    await db
      .collection("site_settings")
      .doc("public")
      .set(
        { ...body.settings, updatedAt: FieldValue.serverTimestamp() },
        { merge: true }
      );

    await writeAuditLog({
      actor: auth.actor,
      action: "settings.update",
      targetCollection: "site_settings",
      targetId: "public",
      summary: "Updated public hero / announcement / social settings",
    });

    revalidatePath("/");
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "No update payload provided" }, { status: 400 });
}

import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { writeAuditLog } from "@/lib/security/audit";
import { verifyAdminRequest } from "@/lib/security/auth-guard";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await verifyAdminRequest(req, ["admin", "editor"]);
  if (!auth.actor) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const { id } = await params;
  const snap = await db
    .collection("rsvps")
    .where("eventId", "==", id)
    .orderBy("createdAt", "desc")
    .get();

  const rows = snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    createdAt: d.data().createdAt?.toDate?.()?.toISOString?.() || "",
  }));

  const format = req.nextUrl.searchParams.get("format");
  if (format === "csv") {
    await writeAuditLog({
      actor: auth.actor,
      action: "member.export",
      targetCollection: "rsvps",
      targetId: id,
      summary: `Exported ${rows.length} RSVPs for event ${id}`,
    });

    const header = [
      "RSVP Code",
      "Name",
      "Email",
      "Phone",
      "Guests",
      "Status",
      "Email Consent",
      "WhatsApp Consent",
      "Created At",
    ].join(",");

    const csvEscape = (v: unknown) =>
      `"${String(v ?? "").replace(/"/g, '""')}"`;

    const lines = rows.map((r: Record<string, unknown>) =>
      [
        csvEscape(r.rsvpCode),
        csvEscape(r.name),
        csvEscape(r.email),
        csvEscape(r.phone),
        csvEscape(r.guestCount),
        csvEscape(r.status),
        csvEscape(r.emailMarketingConsent),
        csvEscape(r.whatsappMarketingConsent),
        csvEscape(r.createdAt),
      ].join(",")
    );

    return new NextResponse([header, ...lines].join("\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="rsvps-${id}.csv"`,
      },
    });
  }

  return NextResponse.json({ rsvps: rows });
}

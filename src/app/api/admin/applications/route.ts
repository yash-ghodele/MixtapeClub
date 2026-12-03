import { FieldValue } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { writeAuditLog } from "@/lib/security/audit";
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

  const snap = await db
    .collection("applications")
    .orderBy("createdAt", "desc")
    .get();
  return NextResponse.json({
    applications: snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      createdAt: d.data().createdAt?.toDate?.()?.toISOString?.() || null,
    })),
  });
}

export async function PATCH(req: NextRequest) {
  const auth = await verifyAdminRequest(req, ["admin", "editor"]);
  if (!auth.actor) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const body = (await req.json()) as {
    id?: string;
    status?: "pending" | "shortlisted" | "approved" | "rejected";
    reviewNotes?: string;
    promoteToDraftArtist?: boolean;
  };

  if (!body.id) {
    return NextResponse.json({ error: "Application ID required" }, { status: 400 });
  }

  const appRef = db.collection("applications").doc(body.id);
  const appSnap = await appRef.get();
  if (!appSnap.exists) {
    return NextResponse.json({ error: "Application not found" }, { status: 404 });
  }

  const appData = appSnap.data()!;
  let promotedArtistId = appData.promotedArtistId as string | undefined;

  if (body.promoteToDraftArtist && !promotedArtistId) {
    const slugBase = String(appData.artistName || "artist")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const slug = `${slugBase}-${body.id.slice(0, 5)}`;

    await db.collection("artists").doc(slug).set({
      slug,
      name: String(appData.artistName || "Artist").toUpperCase(),
      genres: appData.genres || ["Indie"],
      city: appData.city || "Chhatrapati Sambhajinagar",
      portraitUrl: "/images/artist-01.webp",
      shortBio: String(appData.bio || "").slice(0, 140),
      bio: String(appData.bio || ""),
      isOfficialMember: false,
      isFeaturedSpotlight: false,
      socials: {},
      eventIds: [],
      publicationStatus: "draft",
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });
    promotedArtistId = slug;
  }

  await appRef.update({
    ...(body.status ? { status: body.status } : {}),
    ...(typeof body.reviewNotes === "string"
      ? { reviewNotes: body.reviewNotes }
      : {}),
    ...(promotedArtistId ? { promotedArtistId } : {}),
    reviewedBy: auth.actor.uid,
    updatedAt: FieldValue.serverTimestamp(),
  });

  await writeAuditLog({
    actor: auth.actor,
    action: body.promoteToDraftArtist ? "application.promote" : "application.update",
    targetCollection: "applications",
    targetId: body.id,
    summary: body.promoteToDraftArtist
      ? `Promoted application ${body.id} to draft artist ${promotedArtistId}`
      : `Updated application ${body.id} status to ${body.status || "unchanged"}`,
  });

  return NextResponse.json({ success: true, promotedArtistId });
}

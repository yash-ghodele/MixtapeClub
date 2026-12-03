import { FieldValue } from "firebase-admin/firestore";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminDb } from "@/lib/firebase/admin";
import { writeAuditLog } from "@/lib/security/audit";
import { verifyAdminRequest } from "@/lib/security/auth-guard";

const artistSchema = z.object({
  slug: z.string().trim().min(2).max(120),
  name: z.string().trim().min(2).max(120),
  genres: z.array(z.string().trim().min(1)).min(1),
  city: z.string().trim().min(2).max(80),
  portraitUrl: z.string().trim().min(1),
  shortBio: z.string().trim().min(5).max(180),
  bio: z.string().trim().min(10).max(3000),
  isOfficialMember: z.boolean().default(false),
  isFeaturedSpotlight: z.boolean().default(false),
  publicationStatus: z.enum(["draft", "published"]).default("draft"),
});

export async function GET(req: NextRequest) {
  const auth = await verifyAdminRequest(req, ["admin", "editor"]);
  if (!auth.actor) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const snap = await db.collection("artists").orderBy("createdAt", "desc").get();
  return NextResponse.json({
    artists: snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      createdAt: d.data().createdAt?.toDate?.()?.toISOString?.() || null,
    })),
  });
}

export async function POST(req: NextRequest) {
  const auth = await verifyAdminRequest(req, ["admin", "editor"]);
  if (!auth.actor) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const parsed = artistSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid artist data" },
      { status: 400 }
    );
  }

  const d = parsed.data;
  await db.collection("artists").doc(d.slug).set({
    ...d,
    socials: {},
    eventIds: [],
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  await writeAuditLog({
    actor: auth.actor,
    action: "artist.create",
    targetCollection: "artists",
    targetId: d.slug,
    summary: `Created artist "${d.name}" (${d.publicationStatus})`,
  });

  revalidatePath("/");
  revalidatePath("/artists");
  return NextResponse.json({ success: true, id: d.slug });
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
    publicationStatus?: "draft" | "published";
    isOfficialMember?: boolean;
    isFeaturedSpotlight?: boolean;
  };
  if (!body.id) {
    return NextResponse.json({ error: "Artist ID required" }, { status: 400 });
  }

  const update: Record<string, unknown> = {
    updatedAt: FieldValue.serverTimestamp(),
  };
  if (body.publicationStatus) update.publicationStatus = body.publicationStatus;
  if (typeof body.isOfficialMember === "boolean") {
    update.isOfficialMember = body.isOfficialMember;
  }
  if (typeof body.isFeaturedSpotlight === "boolean") {
    update.isFeaturedSpotlight = body.isFeaturedSpotlight;
  }

  await db.collection("artists").doc(body.id).update(update);
  await writeAuditLog({
    actor: auth.actor,
    action: "artist.update",
    targetCollection: "artists",
    targetId: body.id,
    summary: `Updated artist ${body.id}`,
  });

  revalidatePath("/");
  revalidatePath("/artists");
  return NextResponse.json({ success: true });
}

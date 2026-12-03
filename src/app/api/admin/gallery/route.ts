import { FieldValue } from "firebase-admin/firestore";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminDb } from "@/lib/firebase/admin";
import { writeAuditLog } from "@/lib/security/audit";
import { verifyAdminRequest } from "@/lib/security/auth-guard";

const galleryCreateSchema = z.object({
  url: z.string().trim().min(1),
  width: z.number().int().min(100).max(8000).default(1200),
  height: z.number().int().min(100).max(8000).default(1500),
  category: z.enum(["live", "crowd", "backstage", "portraits"]),
  caption: z.string().trim().max(240).optional().default(""),
  photographerCredit: z.string().trim().max(120).optional().default("MIXTAPE CLUB® Archive"),
  rightsCleared: z.boolean().default(false),
  licenseScope: z
    .enum(["owned", "artist_permitted", "photographer_licensed"])
    .default("owned"),
  featuredOnHome: z.boolean().default(false),
  published: z.boolean().default(false),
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

  const snap = await db.collection("gallery").orderBy("createdAt", "desc").get();
  return NextResponse.json({
    items: snap.docs.map((d) => ({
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

  const parsed = galleryCreateSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid media data" },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const ref = await db.collection("gallery").add({
    type: "image",
    ...d,
    sortOrder: 10,
    createdAt: FieldValue.serverTimestamp(),
  });

  await writeAuditLog({
    actor: auth.actor,
    action: "gallery.publish",
    targetCollection: "gallery",
    targetId: ref.id,
    summary: `Added gallery item (rightsCleared=${d.rightsCleared}, published=${d.published})`,
  });

  revalidatePath("/");
  revalidatePath("/culture");
  return NextResponse.json({ success: true, id: ref.id });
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
    published?: boolean;
    rightsCleared?: boolean;
    featuredOnHome?: boolean;
  };
  if (!body.id) {
    return NextResponse.json({ error: "Media ID required" }, { status: 400 });
  }

  const update: Record<string, unknown> = {};
  if (typeof body.published === "boolean") update.published = body.published;
  if (typeof body.rightsCleared === "boolean") {
    update.rightsCleared = body.rightsCleared;
  }
  if (typeof body.featuredOnHome === "boolean") {
    update.featuredOnHome = body.featuredOnHome;
  }

  await db.collection("gallery").doc(body.id).update(update);
  await writeAuditLog({
    actor: auth.actor,
    action: "gallery.rights_update",
    targetCollection: "gallery",
    targetId: body.id,
    summary: `Updated gallery item ${body.id}: ${JSON.stringify(update)}`,
  });

  revalidatePath("/");
  revalidatePath("/culture");
  return NextResponse.json({ success: true });
}

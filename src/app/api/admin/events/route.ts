import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminDb } from "@/lib/firebase/admin";
import { writeAuditLog } from "@/lib/security/audit";
import { verifyAdminRequest } from "@/lib/security/auth-guard";

const eventPayloadSchema = z.object({
  id: z.string().trim().min(1).optional(),
  slug: z.string().trim().min(2).max(120),
  title: z.string().trim().min(2).max(160),
  tagline: z.string().trim().max(240).optional().default(""),
  category: z.enum([
    "gig",
    "acoustic",
    "festival",
    "themed_night",
    "open_mic",
    "jam",
  ]),
  publicationStatus: z.enum(["draft", "published", "archived"]),
  bookingStatus: z.enum([
    "coming_soon",
    "rsvp_open",
    "tickets_live",
    "sold_out",
    "past",
  ]),
  featuredOnHome: z.boolean().default(false),
  posterUrl: z.string().trim().min(1),
  startDate: z.string().trim().min(1),
  doorsOpenTime: z.string().trim().max(40).optional().default(""),
  venueName: z.string().trim().min(2).max(160),
  venueAddress: z.string().trim().min(2).max(240),
  venueCity: z.string().trim().min(2).max(80),
  description: z.string().trim().min(10).max(5000),
  ticketingMode: z.enum(["none", "rsvp", "razorpay"]).default("rsvp"),
  rsvpCapacity: z.number().int().min(0).max(10000).default(80),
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

  const snap = await db.collection("events").orderBy("startDate", "desc").get();
  return NextResponse.json({
    events: snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      startDate: d.data().startDate?.toDate?.()?.toISOString?.() || d.data().startDate,
      createdAt: d.data().createdAt?.toDate?.()?.toISOString?.() || null,
      updatedAt: d.data().updatedAt?.toDate?.()?.toISOString?.() || null,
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

  const parsed = eventPayloadSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid event data" },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const docId = d.id || d.slug;
  await db.collection("events").doc(docId).set({
    slug: d.slug,
    title: d.title,
    tagline: d.tagline,
    category: d.category,
    publicationStatus: d.publicationStatus,
    bookingStatus: d.bookingStatus,
    featuredOnHome: d.featuredOnHome,
    posterUrl: d.posterUrl,
    startDate: Timestamp.fromDate(new Date(d.startDate)),
    doorsOpenTime: d.doorsOpenTime,
    venue: {
      name: d.venueName,
      address: d.venueAddress,
      city: d.venueCity,
    },
    description: d.description,
    lineupArtistIds: [],
    ticketingMode: d.ticketingMode,
    rsvpCapacity: d.rsvpCapacity,
    rsvpCount: 0,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  await writeAuditLog({
    actor: auth.actor,
    action: "event.create",
    targetCollection: "events",
    targetId: docId,
    summary: `Created event "${d.title}" (${d.publicationStatus} / ${d.bookingStatus})`,
  });

  revalidatePath("/");
  revalidatePath("/experiences");
  revalidatePath(`/experiences/${d.slug}`);

  return NextResponse.json({ success: true, id: docId });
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
    publicationStatus?: "draft" | "published" | "archived";
    bookingStatus?: "coming_soon" | "rsvp_open" | "tickets_live" | "sold_out" | "past";
    featuredOnHome?: boolean;
  };

  if (!body.id) {
    return NextResponse.json({ error: "Event ID required" }, { status: 400 });
  }

  const update: Record<string, unknown> = {
    updatedAt: FieldValue.serverTimestamp(),
  };
  if (body.publicationStatus) update.publicationStatus = body.publicationStatus;
  if (body.bookingStatus) update.bookingStatus = body.bookingStatus;
  if (typeof body.featuredOnHome === "boolean") {
    update.featuredOnHome = body.featuredOnHome;
  }

  await db.collection("events").doc(body.id).update(update);
  await writeAuditLog({
    actor: auth.actor,
    action: body.publicationStatus === "published" ? "event.publish" : "event.update",
    targetCollection: "events",
    targetId: body.id,
    summary: `Updated event ${body.id}: ${JSON.stringify({
      publicationStatus: body.publicationStatus,
      bookingStatus: body.bookingStatus,
      featuredOnHome: body.featuredOnHome,
    })}`,
  });

  revalidatePath("/");
  revalidatePath("/experiences");
  return NextResponse.json({ success: true });
}

import type { Timestamp } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase/admin";
import {
  SEED_ARTISTS,
  SEED_EVENTS,
  SEED_GALLERY,
  SEED_SITE_SETTINGS,
} from "@/lib/data/seed";
import type { ArtistDoc } from "@/types/artist";
import type { GalleryMediaDoc, SiteSettingsDoc } from "@/types/content";
import type { EventDoc } from "@/types/event";

function toIso(value: unknown, fallback = new Date().toISOString()): string {
  if (!value) return fallback;
  if (typeof value === "string") return value;
  if (typeof value === "object" && value !== null && "toDate" in value) {
    return (value as Timestamp).toDate().toISOString();
  }
  return fallback;
}

export async function getPublicSiteSettings(): Promise<SiteSettingsDoc> {
  const db = getAdminDb();
  if (!db) return SEED_SITE_SETTINGS;

  try {
    const snap = await db.collection("site_settings").doc("public").get();
    if (!snap.exists) return SEED_SITE_SETTINGS;
    return { ...SEED_SITE_SETTINGS, ...(snap.data() as Partial<SiteSettingsDoc>) };
  } catch {
    return SEED_SITE_SETTINGS;
  }
}

export async function getPublishedEvents(): Promise<EventDoc[]> {
  const db = getAdminDb();
  if (!db) return SEED_EVENTS;

  try {
    const snap = await db
      .collection("events")
      .where("publicationStatus", "==", "published")
      .orderBy("startDate", "desc")
      .get();

    if (snap.empty) return SEED_EVENTS;

    return snap.docs.map((doc) => {
      const data = doc.data();
      return {
        ...(data as Omit<EventDoc, "id" | "startDate" | "endDate" | "createdAt" | "updatedAt">),
        id: doc.id,
        startDate: toIso(data.startDate),
        endDate: data.endDate ? toIso(data.endDate) : undefined,
        createdAt: toIso(data.createdAt),
        updatedAt: toIso(data.updatedAt),
      };
    });
  } catch {
    return SEED_EVENTS;
  }
}

export async function getEventBySlug(slug: string): Promise<EventDoc | null> {
  const events = await getPublishedEvents();
  return events.find((ev) => ev.slug === slug) ?? null;
}

export async function getPublishedArtists(): Promise<ArtistDoc[]> {
  const db = getAdminDb();
  if (!db) return SEED_ARTISTS;

  try {
    const snap = await db
      .collection("artists")
      .where("publicationStatus", "==", "published")
      .orderBy("createdAt", "desc")
      .get();

    if (snap.empty) return SEED_ARTISTS;

    return snap.docs.map((doc) => {
      const data = doc.data();
      return {
        ...(data as Omit<ArtistDoc, "id" | "createdAt" | "updatedAt">),
        id: doc.id,
        createdAt: toIso(data.createdAt),
        updatedAt: toIso(data.updatedAt),
      };
    });
  } catch {
    return SEED_ARTISTS;
  }
}

export async function getArtistBySlug(slug: string): Promise<ArtistDoc | null> {
  const artists = await getPublishedArtists();
  return artists.find((a) => a.slug === slug) ?? null;
}

export async function getPublishedGallery(
  homeOnly = false
): Promise<GalleryMediaDoc[]> {
  const db = getAdminDb();
  if (!db) {
    return homeOnly
      ? SEED_GALLERY.filter((item) => item.featuredOnHome)
      : SEED_GALLERY;
  }

  try {
    let query = db
      .collection("gallery")
      .where("published", "==", true)
      .where("rightsCleared", "==", true);

    if (homeOnly) {
      query = query.where("featuredOnHome", "==", true);
    }

    const snap = await query.orderBy("sortOrder", "asc").get();
    if (snap.empty) {
      return homeOnly
        ? SEED_GALLERY.filter((item) => item.featuredOnHome)
        : SEED_GALLERY;
    }

    return snap.docs.map((doc) => {
      const data = doc.data();
      return {
        ...(data as Omit<GalleryMediaDoc, "id" | "createdAt">),
        id: doc.id,
        createdAt: toIso(data.createdAt),
      };
    });
  } catch {
    return homeOnly
      ? SEED_GALLERY.filter((item) => item.featuredOnHome)
      : SEED_GALLERY;
  }
}

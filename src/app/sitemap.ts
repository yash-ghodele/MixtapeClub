import type { MetadataRoute } from "next";
import {
  getPublishedArtists,
  getPublishedEvents,
} from "@/lib/firebase/firestore-public";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const [events, artists] = await Promise.all([
    getPublishedEvents(),
    getPublishedArtists(),
  ]);

  const staticRoutes = [
    "",
    "/experiences",
    "/collective",
    "/artists",
    "/culture",
    "/get-involved",
    "/privacy-policy",
    "/terms",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));

  const eventRoutes = events.map((ev) => ({
    url: `${baseUrl}/experiences/${ev.slug}`,
    lastModified: new Date(ev.updatedAt),
  }));

  const artistRoutes = artists.map((ar) => ({
    url: `${baseUrl}/artists/${ar.slug}`,
    lastModified: new Date(ar.updatedAt),
  }));

  return [...staticRoutes, ...eventRoutes, ...artistRoutes];
}

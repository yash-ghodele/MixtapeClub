import { About } from "@/components/home/About";
import { ArtistSpotlight } from "@/components/home/ArtistSpotlight";
import { CommunityCTA } from "@/components/home/CommunityCTA";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Pillars } from "@/components/home/Pillars";
import { UpcomingEvents } from "@/components/home/UpcomingEvents";
import {
  getPublishedArtists,
  getPublishedEvents,
  getPublishedGallery,
} from "@/lib/firebase/firestore-public";

import { SITE_CONFIG } from "@/lib/site-config";

export const revalidate = 300;

export default async function HomePage() {
  const [events, artists, galleryItems] = await Promise.all([
    getPublishedEvents(),
    getPublishedArtists(),
    getPublishedGallery(true),
  ]);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.socials.email,
    sameAs: [SITE_CONFIG.socials.instagramUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chhatrapati Sambhajinagar",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <Hero />
      <Marquee />
      <Pillars />
      <UpcomingEvents events={events} />
      <About />
      <ArtistSpotlight artists={artists} />
      <GalleryPreview items={galleryItems} />
      <CommunityCTA />
    </>
  );
}

import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EventCard } from "@/components/experiences/EventCard";
import { Button } from "@/components/ui/Button";
import {
  getArtistBySlug,
  getPublishedArtists,
  getPublishedEvents,
} from "@/lib/firebase/firestore-public";

export async function generateStaticParams() {
  const artists = await getPublishedArtists();
  return artists.map((artist) => ({ slug: artist.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artist = await getArtistBySlug(slug);
  if (!artist) return { title: "Artist Not Found" };
  return {
    title: artist.name,
    description: artist.shortBio,
    openGraph: {
      title: `${artist.name} | MIXTAPE CLUB®`,
      description: artist.shortBio,
      images: [{ url: artist.portraitUrl }],
    },
  };
}

export default async function ArtistDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [artist, allEvents] = await Promise.all([
    getArtistBySlug(slug),
    getPublishedEvents(),
  ]);

  if (!artist) notFound();

  const relatedEvents = allEvents.filter((ev) =>
    artist.eventIds.includes(ev.id)
  );

  return (
    <section className="bg-[#15191A] py-10 text-[#FFF7EE] sm:py-14 md:py-20">
      <div className="editorial-container">
        <Link
          href="/artists"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#A3A9AD] transition-colors hover:text-[#F6C83B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          ALL ARTISTS
        </Link>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[8px] border border-[#343B3F] bg-[#635E94]">
              <Image
                src={artist.portraitUrl}
                alt={artist.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              {artist.isOfficialMember && (
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-[2px] bg-[#15191A] px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#F6C83B]">
                  <span className="h-2.5 w-2.5 rounded-full border-2 border-[#F6C83B]" />
                  COLLECTIVE
                </span>
              )}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              {artist.genres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-[2px] border border-[#343B3F] bg-[#1C2124] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#9C99C4]"
                >
                  {genre}
                </span>
              ))}
            </div>

            <h1 className="font-display text-5xl font-black uppercase leading-[0.88] text-[#FFF7EE] sm:text-7xl">
              {artist.name}
            </h1>

            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#A3A9AD]">
              <MapPin className="h-3.5 w-3.5 text-[#F6C83B]" aria-hidden="true" />
              BASED IN {artist.city}
            </p>

            <div className="rounded-[6px] border border-[#343B3F] bg-[#1C2124] p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#F6C83B]">
                ARTIST LINER NOTES
              </p>
              <p className="mt-3 font-sans text-base leading-relaxed text-[#D9D3CA] sm:text-lg">
                {artist.bio}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {artist.socials.instagram && (
                <Button href={artist.socials.instagram} external variant="secondary">
                  INSTAGRAM
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              )}
              {artist.socials.spotify && (
                <Button href={artist.socials.spotify} external variant="secondary">
                  SPOTIFY
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              )}
              {artist.socials.youtube && (
                <Button href={artist.socials.youtube} external variant="secondary">
                  YOUTUBE
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>
        </div>

        {relatedEvents.length > 0 && (
          <div className="mt-20 border-t border-[#343B3F] pt-14">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#9C99C4]">
              STAGE HISTORY
            </p>
            <h2 className="mt-2 mb-8 font-display text-4xl font-black uppercase text-[#FFF7EE]">
              MIXTAPE CLUB® SESSIONS
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedEvents.map((ev) => (
                <EventCard key={ev.id} event={ev} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

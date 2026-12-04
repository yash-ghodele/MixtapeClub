import { ArrowLeft, Calendar, MapPin, Music, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtistCard } from "@/components/artists/ArtistCard";
import { MasonryGallery } from "@/components/culture/MasonryGallery";
import { RsvpForm } from "@/components/forms/RsvpForm";
import { Button } from "@/components/ui/Button";
import {
  getEventBySlug,
  getPublishedArtists,
  getPublishedEvents,
  getPublishedGallery,
} from "@/lib/firebase/firestore-public";

export async function generateStaticParams() {
  const events = await getPublishedEvents();
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Experience Not Found" };

  return {
    title: event.title,
    description: event.tagline || event.description.slice(0, 155),
    openGraph: {
      title: `${event.title} | MIXTAPE CLUB®`,
      description: event.tagline || event.description.slice(0, 155),
      images: [{ url: event.posterUrl }],
    },
  };
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [event, allArtists, allGallery] = await Promise.all([
    getEventBySlug(slug),
    getPublishedArtists(),
    getPublishedGallery(false),
  ]);

  if (!event) notFound();

  const lineup = allArtists.filter((a) => event.lineupArtistIds.includes(a.id));
  const eventGallery = allGallery.filter((g) => g.eventId === event.id);

  const formattedDate = new Date(event.startDate).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: event.title,
    startDate: event.startDate,
    location: {
      "@type": "Place",
      name: event.venue.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: event.venue.address,
        addressLocality: event.venue.city,
        addressCountry: "IN",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "MIXTAPE CLUB®",
    },
  };

  return (
    <section className="bg-[#15191A] py-10 text-[#FFF7EE] sm:py-14 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="editorial-container">
        <Link
          href="/experiences"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#A3A9AD] transition-colors hover:text-[#F6C83B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          ALL EXPERIENCES
        </Link>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Poster Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[8px] border border-[#343B3F] bg-[#635E94]">
              <Image
                src={event.posterUrl}
                alt={event.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Info & Conversion Column */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <span className="inline-flex items-center gap-2 rounded-[2px] bg-[#F6C83B] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#15191A]">
                {event.category.replace("_", " ")} ·{" "}
                {event.bookingStatus.replace("_", " ")}
              </span>
              <h1 className="mt-4 font-display text-4xl font-black uppercase leading-[0.88] text-[#FFF7EE] sm:text-6xl md:text-7xl">
                {event.title}
              </h1>
              {event.tagline && (
                <p className="mt-4 font-sans text-lg text-[#D9D3CA]">
                  {event.tagline}
                </p>
              )}
            </div>

            {/* Cream Liner Notes Spec Sheet */}
            <div className="grid grid-cols-1 gap-4 rounded-[8px] border-2 border-[#FFF7EE] bg-[#F9E8D6] p-5 text-[#15191A] sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Calendar
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#635E94]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5E564E]">
                    DATE &amp; DOORS
                  </p>
                  <p className="mt-1 font-sans text-sm font-semibold">
                    {formattedDate}
                  </p>
                  {event.doorsOpenTime && (
                    <p className="font-mono text-xs text-[#5E564E]">
                      Doors: {event.doorsOpenTime}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#635E94]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5E564E]">
                    VENUE
                  </p>
                  <p className="mt-1 font-sans text-sm font-semibold">
                    {event.venue.name}
                  </p>
                  <p className="font-sans text-xs text-[#5E564E]">
                    {event.venue.address}, {event.venue.city}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Music
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#635E94]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5E564E]">
                    FORMAT
                  </p>
                  <p className="mt-1 font-sans text-sm font-semibold capitalize">
                    {event.category.replace("_", " ")} session
                  </p>
                </div>
              </div>

              {event.rsvpCapacity ? (
                <div className="flex items-start gap-3">
                  <Users
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#635E94]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5E564E]">
                      CAPACITY
                    </p>
                    <p className="mt-1 font-mono text-xs font-semibold">
                      {event.rsvpCount ?? 0} / {event.rsvpCapacity} claimed
                    </p>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="space-y-4 font-sans text-base leading-relaxed text-[#D9D3CA]">
              <p>{event.description}</p>
            </div>

            {event.bookingStatus === "rsvp_open" &&
              event.ticketingMode === "rsvp" && (
                <RsvpForm eventId={event.id} eventTitle={event.title} />
              )}

            {event.bookingStatus === "tickets_live" &&
              event.externalTicketUrl && (
                <Button
                  href={event.externalTicketUrl}
                  external
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Get tickets ↗
                </Button>
              )}

            {event.bookingStatus === "coming_soon" && (
              <div className="rounded-[6px] border border-[#343B3F] bg-[#1C2124] p-6">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#F6C83B]">
                  LINEUP &amp; RSVP DROPPING SOON
                </p>
                <p className="mt-2 font-sans text-sm text-[#A3A9AD]">
                  Join the Stay in the Mix list to get early access as soon as
                  spots open.
                </p>
                <div className="mt-4">
                  <Button
                    href="/get-involved?tab=updates"
                    className="w-full sm:w-auto"
                  >
                    Notify me ↗
                  </Button>
                </div>
              </div>
            )}

            {event.bookingStatus === "past" && event.recap?.summary && (
              <div className="rounded-[6px] border border-[#9C99C4]/40 bg-[#1C2124] p-6">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#9C99C4]">
                  EVENT RECAP // LINER NOTE
                </p>
                <p className="mt-2 font-sans text-base leading-relaxed text-[#FFF7EE]">
                  {event.recap.summary}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Lineup Section */}
        {lineup.length > 0 && (
          <div className="mt-20 border-t border-[#343B3F] pt-14">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#9C99C4]">
              PERFORMERS
            </p>
            <h2 className="mt-2 mb-8 font-display text-4xl font-black uppercase text-[#FFF7EE]">
              IN THE LINEUP
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {lineup.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} />
              ))}
            </div>
          </div>
        )}

        {/* Event Archive Photos */}
        {eventGallery.length > 0 && (
          <div className="mt-20 border-t border-[#343B3F] pt-14">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#9C99C4]">
              THE MIXTAPE ARCHIVE
            </p>
            <h2 className="mt-2 mb-8 font-display text-4xl font-black uppercase text-[#FFF7EE]">
              CAPTURED FROM THIS NIGHT
            </h2>
            <MasonryGallery items={eventGallery} />
          </div>
        )}
      </div>
    </section>
  );
}

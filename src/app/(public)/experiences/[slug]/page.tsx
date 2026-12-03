import { ArrowLeft, ArrowUpRight, Calendar, MapPin } from "lucide-react";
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
    <section className="py-10 sm:py-14 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="editorial-container">
        <Link
          href="/experiences"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#8C8982] hover:text-[#F15B36]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          ALL EXPERIENCES
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Poster Column */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] border border-[#292929] bg-[#171717]">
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
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
                {event.category.replace("_", " ")} ·{" "}
                {event.bookingStatus.replace("_", " ")}
              </p>
              <h1 className="mt-3 font-display text-3xl uppercase leading-[0.95] tracking-[-0.02em] text-[#F1EEE7] sm:text-5xl md:text-6xl">
                {event.title}
              </h1>
              {event.tagline && (
                <p className="mt-4 font-sans text-lg text-[#F1EEE7]/85">
                  {event.tagline}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-[4px] border border-[#292929] bg-[#171717] p-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Calendar
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F15B36]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8C8982]">
                    DATE &amp; TIME
                  </p>
                  <p className="mt-1 font-sans text-sm text-[#F1EEE7]">
                    {formattedDate}
                  </p>
                  {event.doorsOpenTime && (
                    <p className="font-mono text-xs text-[#8C8982]">
                      Doors: {event.doorsOpenTime}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F15B36]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8C8982]">
                    VENUE
                  </p>
                  <p className="mt-1 font-sans text-sm text-[#F1EEE7]">
                    {event.venue.name}
                  </p>
                  <p className="font-sans text-xs text-[#8C8982]">
                    {event.venue.address}, {event.venue.city}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 font-sans text-base leading-relaxed text-[#F1EEE7]/85">
              <p>{event.description}</p>
            </div>

            {/* Conversion / Status Box */}
            {event.bookingStatus === "rsvp_open" &&
              event.ticketingMode === "rsvp" && (
                <RsvpForm eventId={event.id} eventTitle={event.title} />
              )}

            {event.bookingStatus === "tickets_live" &&
              event.externalTicketUrl && (
                <Button href={event.externalTicketUrl} external size="lg" className="w-full sm:w-auto">
                  GET TICKETS
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              )}

            {event.bookingStatus === "coming_soon" && (
              <div className="rounded-[4px] border border-[#292929] bg-[#171717] p-6">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#D6EF69]">
                  LINEUP &amp; RSVP DROPPING SOON
                </p>
                <p className="mt-2 font-sans text-sm text-[#8C8982]">
                  Join the Stay in the Mix list to get early access as soon as
                  spots open.
                </p>
                <div className="mt-4">
                  <Button href="/get-involved?tab=updates" className="w-full sm:w-auto">
                    NOTIFY ME
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            )}

            {event.bookingStatus === "past" && event.recap?.summary && (
              <div className="rounded-[4px] border border-[#292929] bg-[#171717] p-6">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#F15B36]">
                  EVENT RECAP
                </p>
                <p className="mt-2 font-sans text-base text-[#F1EEE7]/85">
                  {event.recap.summary}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Lineup Section */}
        {lineup.length > 0 && (
          <div className="mt-20 border-t border-[#292929] pt-14">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
              PERFORMERS
            </p>
            <h2 className="mt-2 mb-8 font-heading text-3xl font-bold uppercase text-[#F1EEE7]">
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
          <div className="mt-20 border-t border-[#292929] pt-14">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
              THE MIXTAPE ARCHIVE
            </p>
            <h2 className="mt-2 mb-8 font-heading text-3xl font-bold uppercase text-[#F1EEE7]">
              CAPTURED FROM THIS NIGHT
            </h2>
            <MasonryGallery items={eventGallery} />
          </div>
        )}
      </div>
    </section>
  );
}

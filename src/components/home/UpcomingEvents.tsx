import { ArrowUpRight, Calendar, MapPin, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EventCard } from "@/components/experiences/EventCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { EventDoc } from "@/types/event";

function formatEventDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Date TBA";
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

export function UpcomingEvents({ events }: { events: EventDoc[] }) {
  const upcoming = events.filter((e) => e.bookingStatus !== "past");
  const past = events.filter((e) => e.bookingStatus === "past");
  const featuredUpcoming = upcoming[0];
  const secondaryCards = [...upcoming.slice(1), ...past].slice(0, 2);

  return (
    <section className="bg-[#141413] py-16 md:py-28">
      <div className="editorial-container">
        <Reveal className="mb-10 flex flex-col gap-5 border-b border-[#2A2A27] pb-8 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
              02 / THE EXPERIENCE
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-[-0.025em] text-[#F2EDE2] sm:text-4xl md:text-5xl">
              THE NEXT TRACK IS YOURS.
            </h2>
          </div>

          <Link
            href="/experiences"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#F2EDE2] transition-colors hover:text-[#F15B36]"
          >
            <span>VIEW ALL EXPERIENCES</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        {featuredUpcoming ? (
          <div className="space-y-6">
            {/* Featured Upcoming Session Split Flyer */}
            <Reveal>
              <div className="grid grid-cols-1 overflow-hidden rounded-[4px] border border-[#2A2A27] bg-[#0B0B0A] lg:grid-cols-12">
                <Link
                  href={`/experiences/${featuredUpcoming.slug}`}
                  className="group relative aspect-[4/3] overflow-hidden bg-[#141413] sm:aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:min-h-[420px]"
                >
                  <Image
                    src={featuredUpcoming.posterUrl}
                    alt={featuredUpcoming.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0B0B0A]/40"
                  />
                  <span className="absolute top-4 left-4 rounded-[2px] bg-[#F15B36] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0B0B0A]">
                    {featuredUpcoming.bookingStatus === "rsvp_open"
                      ? "FEATURED DROP // RSVP OPEN"
                      : featuredUpcoming.bookingStatus.replace("_", " ")}
                  </span>
                </Link>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F15B36]">
                      <span>{featuredUpcoming.category.replace("_", " ")}</span>
                      <span className="text-[#706C64]">·</span>
                      <span className="text-[#9B89D9]">
                        {featuredUpcoming.venue.city}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-3xl uppercase leading-[0.95] tracking-[-0.02em] text-[#F2EDE2] sm:text-5xl">
                      <Link
                        href={`/experiences/${featuredUpcoming.slug}`}
                        className="transition-colors hover:text-[#F15B36]"
                      >
                        {featuredUpcoming.title}
                      </Link>
                    </h3>

                    <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-[#9E998E] sm:text-base">
                      {featuredUpcoming.tagline || featuredUpcoming.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-3 border-y border-[#2A2A27] py-4 sm:grid-cols-2">
                      <div className="flex items-start gap-2.5">
                        <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#F15B36]" />
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#706C64]">
                            DATE &amp; DOORS
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-[#F2EDE2]">
                            {formatEventDate(featuredUpcoming.startDate)}
                            {featuredUpcoming.doorsOpenTime
                              ? ` · ${featuredUpcoming.doorsOpenTime}`
                              : ""}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F15B36]" />
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#706C64]">
                            VENUE
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-[#F2EDE2]">
                            {featuredUpcoming.venue.name}
                          </p>
                        </div>
                      </div>
                    </div>

                    {featuredUpcoming.rsvpCapacity ? (
                      <div className="mt-5">
                        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.06em] text-[#9E998E]">
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="h-3.5 w-3.5 text-[#F2B728]" />
                            ROOM CAPACITY
                          </span>
                          <span className="text-[#F2EDE2]">
                            {featuredUpcoming.rsvpCount ?? 0} /{" "}
                            {featuredUpcoming.rsvpCapacity} SPOTS CLAIMED
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1C1C1A]">
                          <div
                            className="h-full bg-gradient-to-r from-[#9B89D9] via-[#F2B728] to-[#F15B36]"
                            style={{
                              width: `${Math.min(
                                100,
                                Math.round(
                                  ((featuredUpcoming.rsvpCount ?? 0) /
                                    featuredUpcoming.rsvpCapacity) *
                                    100
                                )
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Button
                      href={`/experiences/${featuredUpcoming.slug}`}
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      {featuredUpcoming.bookingStatus === "rsvp_open"
                        ? "RESERVE YOUR SPOT"
                        : "VIEW EXPERIENCE"}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button
                      href="/get-involved?tab=artist"
                      variant="secondary"
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      APPLY FOR OPEN MIC
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>

            {secondaryCards.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {secondaryCards.map((ev, idx) => (
                  <Reveal key={ev.id} delay={idx * 0.06}>
                    <EventCard event={ev} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        ) : (
          <Reveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="flex flex-col justify-between rounded-[4px] border border-[#2A2A27] bg-[#0B0B0A] p-6 sm:p-8 lg:col-span-7 md:p-10">
                <div>
                  <span className="inline-block rounded-[2px] bg-[#D6EF69] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0B0B0A]">
                    NEXT UP / ANNOUNCEMENT SOON
                  </span>
                  <h3 className="mt-5 font-display text-3xl uppercase leading-[0.95] text-[#F2EDE2] sm:text-5xl">
                    SOMETHING IS LOADING...
                  </h3>
                  <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-[#9E998E]">
                    Our next live acoustic night and open-mic jam session in
                    Chhatrapati Sambhajinagar is currently in production. Join
                    the Stay in the Mix list to get first dibs when doors open.
                  </p>
                </div>
                <div className="mt-8">
                  <Button
                    href="/get-involved?tab=updates"
                    className="w-full sm:w-auto"
                  >
                    STAY IN THE MIX
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
              {past[0] && (
                <div className="lg:col-span-5">
                  <EventCard event={past[0]} />
                </div>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

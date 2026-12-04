import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { EventDoc } from "@/types/event";

function formatEventDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "To Be Announced";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

const EVENING_TRACKLIST = [
  { label: "Doors & tune-up", time: "18:30" },
  { label: "Featured acoustic sets", time: "19:15" },
  { label: "Open jam rotations", time: "20:00" },
  { label: "The closing circle", time: "21:00" },
];

export function UpcomingEvents({ events }: { events: EventDoc[] }) {
  const upcoming = events.filter((e) => e.bookingStatus !== "past");
  const featured = upcoming[0] ?? null;
  const shelfEvents = featured
    ? events.filter((e) => e.id !== featured.id)
    : events;

  const statusMeta: Record<string, { label: string; dot?: boolean }> = {
    rsvp_open: { label: "REC · RSVP OPEN", dot: true },
    tickets_live: { label: "REC · TICKETS LIVE", dot: true },
    coming_soon: { label: "CUED UP" },
    sold_out: { label: "FULL TAPE · SOLD OUT" },
    past: { label: "REWIND · RECAP" },
  };

  const badge = featured
    ? (statusMeta[featured.bookingStatus] ?? { label: "CUED UP" })
    : null;
  const isOpen = featured?.bookingStatus === "rsvp_open";

  return (
    <section
      id="now-playing"
      className="bg-[#F9E8D6] py-20 text-[#15191A] md:py-28"
    >
      <div className="editorial-container flex flex-col gap-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#5E564E]">
              Now playing
            </p>
            <h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] font-black uppercase leading-[0.9] text-[#15191A]">
              The next tape
            </h2>
          </div>

          <Link
            href="/experiences"
            className="font-mono text-xs uppercase tracking-[0.08em] text-[#15191A] transition-colors hover:text-[#635E94] sm:text-[13px]"
          >
            All experiences + rewind archive →
          </Link>
        </Reveal>

        {/* Unfolded Cassette J-Card or Empty Rewinding State */}
        {featured && badge ? (
          <Reveal delay={0.08}>
            <article className="group flex flex-col overflow-hidden rounded-[10px] border-2 border-[#15191A] bg-[#FFF7EE] md:flex-row">
              {/* Vertical J-Card Spine (decorative duplication) */}
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center justify-center bg-[#15191A] px-4 py-3 text-[#F6C83B] md:w-[76px] md:px-0 md:py-6"
              >
                <span className="font-stencil text-xl font-black uppercase tracking-[0.04em] text-center sm:text-2xl md:whitespace-nowrap md:text-[30px] md:[writing-mode:vertical-rl] md:rotate-180">
                  {featured.title.length > 26
                    ? featured.category.replace("_", " ")
                    : featured.title}
                </span>
              </div>

              {/* Indigo Album Front Panel */}
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-6 bg-[#635E94] p-5 text-[#FFF7EE] sm:p-8 md:min-h-[480px]">
                <div className="flex flex-wrap gap-2.5 font-mono text-[11px] uppercase tracking-[0.08em] sm:text-xs">
                  <span className="inline-flex items-center gap-2 rounded-[2px] bg-[#F6C83B] px-2.5 py-1.5 font-medium text-[#15191A]">
                    {badge.dot && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[#15191A]"
                      />
                    )}
                    {badge.label}
                  </span>
                  <span className="rounded-[2px] border border-[#FFF7EE] px-2.5 py-1.5">
                    {featured.category.replace("_", " ")} · {featured.venue.city}
                  </span>
                </div>

                {featured.posterUrl ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[#FFF7EE]/35 bg-[#15191A]">
                    <Image
                      src={featured.posterUrl}
                      alt={featured.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}

                <h3 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-black uppercase leading-[0.88] text-[#FFF7EE]">
                  {featured.title}
                </h3>
              </div>

              {/* Unfolded Flap: Liner Specs & Tracklist */}
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-6 p-5 transition-transform duration-300 md:group-hover:-translate-y-1 motion-reduce:transition-none sm:p-8">
                <dl className="grid grid-cols-1 gap-4 text-base sm:grid-cols-2">
                  <div className="flex flex-col gap-1">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E564E]">
                      Date
                    </dt>
                    <dd className="font-semibold text-[#15191A]">
                      {formatEventDate(featured.startDate)}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-1">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E564E]">
                      Doors
                    </dt>
                    <dd className="font-semibold text-[#15191A]">
                      {featured.doorsOpenTime || "18:30 IST"}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-1">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E564E]">
                      Venue
                    </dt>
                    <dd className="font-semibold text-[#15191A]">
                      {featured.venue.name}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-1">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E564E]">
                      Entry
                    </dt>
                    <dd className="font-semibold text-[#15191A]">
                      {featured.rsvpCapacity
                        ? `Free RSVP · ${featured.rsvpCapacity} spots`
                        : "Community entry"}
                    </dd>
                  </div>
                </dl>

                <div>
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E564E]">
                    Session rundown
                  </p>
                  <div className="border-b border-[#15191A]">
                    {EVENING_TRACKLIST.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-baseline gap-3 border-t border-[#15191A] py-2.5 text-sm sm:text-base"
                      >
                        <span className="font-semibold text-[#15191A]">
                          {row.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex-1 -translate-y-1 border-b-2 border-dotted border-[#B9AE9F]"
                        />
                        <span className="font-mono text-xs text-[#635E94]">
                          {row.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button
                    href={`/experiences/${featured.slug}`}
                    variant="paper"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    {isOpen ? "RSVP — it's free ↗" : "Explore event ↗"}
                  </Button>
                  <Button
                    href={`/experiences/${featured.slug}`}
                    variant="paper-outline"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Unfold the J-card
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>
        ) : (
          <Reveal delay={0.08}>
            <div className="flex flex-col items-start justify-between gap-8 rounded-[10px] border-2 border-[#15191A] bg-[#FFF7EE] p-6 sm:p-10 md:flex-row md:items-center">
              <div className="space-y-3">
                <div
                  aria-hidden="true"
                  className="inline-flex items-center gap-3 rounded-[30px] bg-[#15191A] px-4 py-2"
                >
                  <span className="h-5 w-5 rounded-full border-2 border-dashed border-[#F6C83B] animate-reel-reverse" />
                  <span className="h-[2px] w-10 bg-[#343B3F]" />
                  <span className="h-5 w-5 rounded-full border-2 border-dashed border-[#9C99C4] animate-reel-reverse" />
                </div>
                <h3 className="font-display text-4xl font-black uppercase leading-none text-[#15191A] sm:text-5xl">
                  The tape is rewinding.
                </h3>
                <p className="max-w-lg font-sans text-base text-[#5E564E]">
                  Next night is being recorded. Get first word when doors and
                  RSVPs open.
                </p>
              </div>
              <Button
                href="/get-involved?tab=updates"
                variant="paper"
                size="lg"
                className="w-full shrink-0 sm:w-auto"
              >
                Stay in the mix ↗
              </Button>
            </div>
          </Reveal>
        )}

        {/* Tape Shelf for Past / Additional Tapes */}
        {shelfEvents.length > 0 && (
          <Reveal delay={0.12}>
            <div className="flex flex-col gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5E564E]">
                Archive shelf · Past &amp; queued pressings
              </p>
              <div className="flex flex-wrap gap-3">
                {shelfEvents.map((ev) => (
                  <Link
                    key={ev.id}
                    href={`/experiences/${ev.slug}`}
                    className="group flex flex-1 min-w-[220px] items-center justify-between gap-4 rounded-[6px] border-2 border-[#15191A] bg-[#15191A] px-4 py-3 text-[#FFF7EE] transition-transform duration-200 hover:-translate-y-1.5 motion-reduce:hover:translate-y-0"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#9C99C4]">
                        {ev.bookingStatus === "past" ? "REWIND · PAST TAPE" : "CUED UP"} ·{" "}
                        {formatEventDate(ev.startDate)}
                      </p>
                      <p className="mt-0.5 truncate font-stencil text-xl font-black uppercase tracking-[0.03em] text-[#F6C83B] sm:text-2xl">
                        {ev.title}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-[#FFF7EE] transition-transform group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

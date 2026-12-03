import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { EventCard } from "@/components/experiences/EventCard";
import { Button } from "@/components/ui/Button";
import type { EventDoc } from "@/types/event";

export function UpcomingEvents({ events }: { events: EventDoc[] }) {
  const upcoming = events.filter((e) => e.bookingStatus !== "past");
  const past = events.filter((e) => e.bookingStatus === "past").slice(0, 1);
  const showcased = [...upcoming, ...past].slice(0, 3);

  return (
    <section className="border-t border-[#292929] bg-[#171717] py-14 md:py-32">
      <div className="editorial-container">
        <div className="mb-12 flex flex-col gap-5 border-b border-[#292929] pb-8 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
              02 / THE EXPERIENCE
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-[-0.02em] text-[#F1EEE7] sm:text-4xl md:text-5xl">
              THE NEXT TRACK IS YOURS.
            </h2>
          </div>

          <Link
            href="/experiences"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#F1EEE7] transition-colors hover:text-[#F15B36]"
          >
            <span>VIEW ALL EXPERIENCES</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {upcoming.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-[4px] border border-[#292929] bg-[#111111] p-6 sm:p-8 lg:col-span-7 md:p-10">
              <div>
                <span className="inline-block rounded-[2px] bg-[#D6EF69] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111]">
                  NEXT UP / EVENT ANNOUNCEMENT
                </span>
                <h3 className="mt-5 font-display text-3xl uppercase leading-[0.95] text-[#F1EEE7] sm:text-5xl">
                  SOMETHING IS LOADING...
                </h3>
                <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-[#8C8982]">
                  Our next live acoustic night and open-mic jam session in
                  Chhatrapati Sambhajinagar is currently in the works. Join the
                  Stay in the Mix waitlist to hear first when doors open.
                </p>
              </div>
              <div className="mt-8">
                <Button href="/get-involved?tab=updates" className="w-full sm:w-auto">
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
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {showcased.map((ev) => (
              <EventCard key={ev.id} event={ev} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

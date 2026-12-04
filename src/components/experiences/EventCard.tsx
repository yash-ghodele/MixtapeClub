import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { BookingStatus, EventDoc } from "@/types/event";

const statusBadgeStyles: Record<
  BookingStatus,
  { label: string; className: string }
> = {
  rsvp_open: {
    label: "RSVP OPEN",
    className: "bg-[#F15B36] text-[#0B0B0A]",
  },
  tickets_live: {
    label: "TICKETS LIVE",
    className: "bg-[#F15B36] text-[#0B0B0A]",
  },
  coming_soon: {
    label: "COMING SOON",
    className: "bg-[#D6EF69] text-[#0B0B0A]",
  },
  sold_out: {
    label: "SOLD OUT",
    className: "bg-[#1C1C1A] text-[#F2EDE2] border border-[#3A3A36]",
  },
  past: {
    label: "PAST ARCHIVE",
    className: "bg-[#0B0B0A]/90 text-[#F2EDE2]/90 border border-[#F2EDE2]/20",
  },
};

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

export function EventCard({ event }: { event: EventDoc }) {
  const badge = statusBadgeStyles[event.bookingStatus];

  return (
    <Link
      href={`/experiences/${event.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-[#2A2A27] bg-[#0B0B0A] transition-all duration-300 hover:border-[#F15B36]/60 hover:bg-[#141413] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15B36]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141413] sm:aspect-[4/5]">
        <Image
          src={event.posterUrl}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-transparent to-[#0B0B0A]/45"
        />
        <span
          className={`absolute top-3.5 left-3.5 rounded-[2px] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.09em] sm:text-[11px] ${badge.className}`}
        >
          {badge.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#F15B36]">
            {event.category.replace("_", " ")} · {event.venue.city}
          </p>
          <h3 className="mt-2 font-heading text-xl font-bold uppercase tracking-[-0.02em] text-[#F2EDE2] transition-colors group-hover:text-[#F15B36] sm:text-2xl">
            {event.title}
          </h3>
          {event.tagline && (
            <p className="mt-2 line-clamp-2 font-sans text-sm leading-relaxed text-[#9E998E]">
              {event.tagline}
            </p>
          )}
        </div>

        <div className="mt-6 space-y-2 border-t border-[#2A2A27] pt-4">
          <p className="flex items-center gap-2 font-mono text-xs text-[#F2EDE2]/90">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#F15B36]" aria-hidden="true" />
            <span>
              {formatEventDate(event.startDate)}
              {event.doorsOpenTime ? ` · ${event.doorsOpenTime}` : ""}
            </span>
          </p>
          <p className="flex items-center gap-2 font-mono text-xs text-[#9E998E]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F15B36]" aria-hidden="true" />
            <span className="truncate">{event.venue.name}</span>
          </p>
          <div className="flex items-center justify-between pt-2 font-mono text-xs uppercase tracking-[0.08em] text-[#F2EDE2] group-hover:text-[#F15B36]">
            <span>
              {event.bookingStatus === "past"
                ? "VIEW RECAP"
                : event.bookingStatus === "rsvp_open"
                  ? "RSVP / EXPLORE"
                  : "EXPLORE EVENT"}
            </span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

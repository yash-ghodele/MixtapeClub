import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { BookingStatus, EventDoc } from "@/types/event";

const statusBadgeStyles: Record<
  BookingStatus,
  { label: string; dot?: boolean; className: string }
> = {
  rsvp_open: {
    label: "REC · RSVP OPEN",
    dot: true,
    className: "bg-[#F6C83B] text-[#15191A]",
  },
  tickets_live: {
    label: "REC · TICKETS LIVE",
    dot: true,
    className: "bg-[#F6C83B] text-[#15191A]",
  },
  coming_soon: {
    label: "CUED UP",
    className: "bg-[#272D30] text-[#FFF7EE] border border-[#343B3F]",
  },
  sold_out: {
    label: "FULL TAPE · SOLD OUT",
    className: "bg-[#15191A] text-[#FFF7EE] border border-[#FFF7EE]/60",
  },
  past: {
    label: "REWIND · RECAP",
    className: "bg-[#9C99C4] text-[#15191A]",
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
      className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-[#343B3F] bg-[#272D30] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F6C83B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C83B]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#635E94] sm:aspect-[4/5]">
        <Image
          src={event.posterUrl}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15191A]/85 via-transparent to-[#15191A]/40"
        />
        <span
          className={`absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] sm:text-[11px] ${badge.className}`}
        >
          {badge.dot && (
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#15191A]"
            />
          )}
          {badge.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#9C99C4]">
            {event.category.replace("_", " ")} · {event.venue.city}
          </p>
          <h3 className="mt-2 font-display text-2xl font-extrabold uppercase leading-[0.95] text-[#FFF7EE] transition-colors group-hover:text-[#F6C83B] sm:text-3xl">
            {event.title}
          </h3>
          {event.tagline && (
            <p className="mt-2 line-clamp-2 font-sans text-sm leading-relaxed text-[#D9D3CA]">
              {event.tagline}
            </p>
          )}
        </div>

        <div className="mt-6 space-y-2 border-t border-[#343B3F] pt-4">
          <p className="flex items-center gap-2 font-mono text-xs text-[#FFF7EE]/90">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#F6C83B]" aria-hidden="true" />
            <span>
              {formatEventDate(event.startDate)}
              {event.doorsOpenTime ? ` · ${event.doorsOpenTime}` : ""}
            </span>
          </p>
          <p className="flex items-center gap-2 font-mono text-xs text-[#A3A9AD]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9C99C4]" aria-hidden="true" />
            <span className="truncate">{event.venue.name}</span>
          </p>
          <div className="flex items-center justify-between pt-2 font-mono text-xs uppercase tracking-[0.08em] text-[#F6C83B]">
            <span>
              {event.bookingStatus === "past"
                ? "VIEW RECAP"
                : event.bookingStatus === "rsvp_open"
                  ? "RSVP / UNFOLD"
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

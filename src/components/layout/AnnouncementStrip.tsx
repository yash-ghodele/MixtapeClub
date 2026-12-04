import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import type { EventDoc } from "@/types/event";

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "TBA";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Kolkata",
  });
}

export function AnnouncementStrip({
  featuredEvent,
}: {
  featuredEvent?: EventDoc | null;
}) {
  if (!SITE_CONFIG.announcement.active && !featuredEvent) return null;

  let text: string = SITE_CONFIG.announcement.text;
  let href: string = SITE_CONFIG.announcement.href;
  let showRecDot = false;

  if (featuredEvent) {
    const dateLabel = formatShortDate(featuredEvent.startDate);
    href = `/experiences/${featuredEvent.slug}`;

    if (featuredEvent.bookingStatus === "rsvp_open") {
      text = `REC — ${featuredEvent.title} · ${dateLabel} · RSVP OPEN`;
      showRecDot = true;
    } else if (featuredEvent.bookingStatus === "tickets_live") {
      text = `REC — ${featuredEvent.title} · ${dateLabel} · TICKETS LIVE`;
      showRecDot = true;
    } else if (featuredEvent.bookingStatus === "sold_out") {
      text = `FULL TAPE — ${featuredEvent.title} · ${dateLabel} · SOLD OUT`;
    } else if (featuredEvent.bookingStatus === "coming_soon") {
      text = `CUED UP — ${featuredEvent.title} · ${dateLabel}`;
    }
  }

  return (
    <div className="relative z-50 border-b border-[#343B3F] bg-[#1C2124] text-[#FFF7EE]">
      <div className="editorial-container flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] sm:text-xs">
        <span className="flex items-center gap-2.5">
          {showRecDot && (
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#F15B36] animate-pulse motion-reduce:animate-none"
            />
          )}
          <span>{text}</span>
        </span>
        <Link
          href={href}
          className="shrink-0 text-[#F6C83B] transition-opacity hover:opacity-80"
        >
          Cue it up →
        </Link>
      </div>
    </div>
  );
}

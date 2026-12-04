import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function AnnouncementStrip() {
  if (!SITE_CONFIG.announcement.active) return null;

  return (
    <div className="relative z-50 border-b border-[#343B3F] bg-[#1C2124] text-[#FFF7EE]">
      <div className="editorial-container flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] sm:text-xs">
        <span className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[#F15B36] animate-pulse"
          />
          <span>Rec — {SITE_CONFIG.announcement.text}</span>
        </span>
        <Link
          href={SITE_CONFIG.announcement.href}
          className="shrink-0 text-[#F6C83B] transition-opacity hover:opacity-80"
        >
          Cue it up →
        </Link>
      </div>
    </div>
  );
}

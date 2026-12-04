import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function AnnouncementStrip() {
  if (!SITE_CONFIG.announcement.active) return null;

  return (
    <div className="relative z-50 border-b border-[#0B0B0A]/20 bg-[#F15B36] text-[#0B0B0A]">
      <Link
        href={SITE_CONFIG.announcement.href}
        className="editorial-container group flex min-h-9 items-center justify-center gap-2.5 py-2 text-center font-mono text-[10px] font-medium uppercase leading-snug tracking-[0.1em] transition-opacity hover:opacity-90 sm:py-1.5 sm:text-[11px]"
      >
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0B0B0A] opacity-55" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0B0B0A]" />
        </span>
        <span>{SITE_CONFIG.announcement.text}</span>
        <ArrowUpRight
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}

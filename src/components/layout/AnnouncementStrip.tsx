import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function AnnouncementStrip() {
  if (!SITE_CONFIG.announcement.active) return null;

  return (
    <div className="relative z-50 bg-[#F15B36] text-[#111111] border-b border-[#111111]/15">
      <Link
        href={SITE_CONFIG.announcement.href}
        className="editorial-container flex min-h-9 items-center justify-center gap-2 py-2 text-center font-mono text-[11px] font-medium uppercase leading-snug tracking-[0.08em] transition-opacity hover:opacity-85 sm:py-1.5 sm:text-xs sm:tracking-[0.1em]"
      >
        <span>{SITE_CONFIG.announcement.text}</span>
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      </Link>
    </div>
  );
}

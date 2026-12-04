import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#2A2A27] bg-[#0B0B0A] pt-14 pb-10 text-[#F2EDE2] md:pt-20 md:pb-12">
      <div className="editorial-container relative z-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[#2A2A27] pb-12 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="space-y-5 md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <Image
                src="/logos/logo-lockup-dark.webp"
                alt="MIXTAPE CLUB®"
                width={132}
                height={103}
                className="h-14 w-auto sm:h-16"
              />
            </Link>
            <div>
              <p className="font-heading text-xl font-bold uppercase tracking-tight text-[#F2EDE2]">
                {SITE_CONFIG.brandName}
              </p>
              <p className="mt-1.5 max-w-sm font-sans text-sm leading-relaxed text-[#9E998E]">
                {SITE_CONFIG.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
                <span className="rounded-[2px] border border-[#2A2A27] bg-[#141413] px-2.5 py-1 text-[#F2EDE2]">
                  {SITE_CONFIG.location}
                </span>
                <span className="rounded-[2px] border border-[#F15B36]/40 bg-[#F15B36]/10 px-2.5 py-1 text-[#F15B36]">
                  {SITE_CONFIG.communityMotto}
                </span>
              </div>
            </div>
          </div>

          {/* Link Directory */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F15B36]">
                SIDE A // EXPLORE
              </p>
              <ul className="space-y-2.5 font-mono text-xs uppercase tracking-[0.06em] text-[#F2EDE2]/85">
                {SITE_CONFIG.navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-0.5 transition-colors hover:text-[#F15B36]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F15B36]">
                SIDE B // CONNECT
              </p>
              <ul className="space-y-2.5 font-mono text-xs uppercase tracking-[0.06em] text-[#F2EDE2]/85">
                <li>
                  <a
                    href={SITE_CONFIG.socials.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 py-0.5 transition-colors hover:text-[#F15B36]"
                  >
                    INSTAGRAM <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.socials.email}`}
                    className="inline-flex items-center gap-1 py-0.5 transition-colors hover:text-[#F15B36]"
                  >
                    EMAIL US <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <Link
                    href="/get-involved?tab=partner"
                    className="inline-flex items-center gap-1 py-0.5 transition-colors hover:text-[#F15B36]"
                  >
                    COLLABORATE <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/get-involved?tab=contact"
                    className="inline-flex items-center gap-1 py-0.5 transition-colors hover:text-[#F15B36]"
                  >
                    BOOKINGS <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 space-y-3 sm:col-span-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F15B36]">
                CLUBHOUSE
              </p>
              <ul className="space-y-2.5 font-mono text-xs uppercase tracking-[0.06em] text-[#F2EDE2]/85">
                <li>
                  <Link
                    href="/get-involved?tab=updates"
                    className="inline-block py-0.5 transition-colors hover:text-[#F15B36]"
                  >
                    STAY IN THE MIX
                  </Link>
                </li>
                <li>
                  <Link
                    href="/get-involved?tab=artist"
                    className="inline-block py-0.5 transition-colors hover:text-[#F15B36]"
                  >
                    ARTIST SUBMISSIONS
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.socials.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-0.5 text-[#9E998E] transition-colors hover:text-[#F15B36]"
                  >
                    {SITE_CONFIG.socials.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Typographic Sleeve Wordmark */}
        <div className="select-none border-b border-[#2A2A27] py-6 sm:py-8">
          <p className="text-center font-display text-[clamp(2.4rem,10.5vw,8.75rem)] uppercase leading-[0.86] tracking-[-0.025em] text-[#F2EDE2]/9">
            MIXTAPE CLUB®
          </p>
          <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-[#706C64] sm:text-xs">
            {SITE_CONFIG.footerMantra}
          </p>
        </div>

        {/* Legal Strip */}
        <div className="flex flex-col gap-3 pt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-[#706C64] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#F2EDE2]">
              PRIVACY POLICY
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#F2EDE2]">
              TERMS
            </Link>
            <Link href="/unsubscribe" className="transition-colors hover:text-[#F2EDE2]">
              UNSUBSCRIBE
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

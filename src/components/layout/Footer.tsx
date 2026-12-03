import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-[#292929] bg-[#111111] py-14 text-[#F1EEE7] md:py-16">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 border-b border-[#292929] pb-10 md:grid-cols-12 md:items-end">
          <div className="space-y-4 md:col-span-6">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <Image
                src="/logos/logo-lockup-dark.webp"
                alt="MIXTAPE CLUB®"
                width={132}
                height={103}
                className="h-16 w-auto"
              />
            </Link>
            <div>
              <p className="font-heading text-lg font-bold tracking-tight text-[#F1EEE7] sm:text-xl">
                {SITE_CONFIG.brandName}
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-[#8C8982]">
                {SITE_CONFIG.footerMantra}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#F15B36]">
                {SITE_CONFIG.location} · {SITE_CONFIG.communityMotto}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-6">
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#F15B36]">
                EXPLORE
              </p>
              <ul className="space-y-2 font-mono text-xs uppercase tracking-[0.06em] text-[#F1EEE7]/85">
                {SITE_CONFIG.navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-[#F15B36]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#F15B36]">
                CONNECT
              </p>
              <ul className="space-y-2 font-mono text-xs uppercase tracking-[0.06em] text-[#F1EEE7]/85">
                <li>
                  <a
                    href={SITE_CONFIG.socials.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#F15B36]"
                  >
                    INSTAGRAM <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.socials.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#F15B36]"
                  >
                    YOUTUBE <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <Link
                    href="/get-involved?tab=partner"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#F15B36]"
                  >
                    COLLABORATE <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/get-involved?tab=contact"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#F15B36]"
                  >
                    CONTACT <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 space-y-2.5 sm:col-span-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#F15B36]">
                COMMUNITY
              </p>
              <ul className="space-y-2 font-mono text-xs uppercase tracking-[0.06em] text-[#F1EEE7]/85">
                <li>
                  <Link
                    href="/get-involved?tab=updates"
                    className="transition-colors hover:text-[#F15B36]"
                  >
                    STAY IN THE MIX
                  </Link>
                </li>
                <li>
                  <Link
                    href="/get-involved?tab=artist"
                    className="transition-colors hover:text-[#F15B36]"
                  >
                    ARTIST SUBMISSIONS
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.socials.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8C8982] transition-colors hover:text-[#F15B36]"
                  >
                    {SITE_CONFIG.socials.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-[#777777] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#F1EEE7]">
              PRIVACY POLICY
            </Link>
            <Link href="/terms" className="hover:text-[#F1EEE7]">
              TERMS
            </Link>
            <Link href="/unsubscribe" className="hover:text-[#F1EEE7]">
              UNSUBSCRIBE
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

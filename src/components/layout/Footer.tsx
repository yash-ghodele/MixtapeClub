import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="bg-[#FFF7EE] text-[#15191A]">
      <div className="editorial-container flex flex-col gap-14 pt-20 pb-10 sm:gap-16 sm:pt-24">
        <p className="font-stencil text-[clamp(3.25rem,9vw,9.375rem)] font-black uppercase leading-[0.84]">
          Made of music.
          <br />
          Built on memories.
        </p>

        <div className="grid grid-cols-2 gap-8 text-base sm:grid-cols-4">
          <nav aria-label="Explore" className="flex flex-col gap-2.5">
            <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E564E]">
              Side A
            </p>
            <Link
              href="/experiences"
              className="text-[#15191A] transition-colors hover:text-[#635E94]"
            >
              Experiences
            </Link>
            <Link
              href="/culture"
              className="text-[#15191A] transition-colors hover:text-[#635E94]"
            >
              Culture
            </Link>
          </nav>

          <nav aria-label="People" className="flex flex-col gap-2.5">
            <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E564E]">
              Side B
            </p>
            <Link
              href="/collective"
              className="text-[#15191A] transition-colors hover:text-[#635E94]"
            >
              Collective
            </Link>
            <Link
              href="/artists"
              className="text-[#15191A] transition-colors hover:text-[#635E94]"
            >
              Artists
            </Link>
            <Link
              href="/get-involved"
              className="text-[#15191A] transition-colors hover:text-[#635E94]"
            >
              Get involved
            </Link>
          </nav>

          <nav aria-label="Follow" className="flex flex-col gap-2.5">
            <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E564E]">
              Follow
            </p>
            <a
              href={SITE_CONFIG.socials.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#15191A] transition-colors hover:text-[#635E94]"
            >
              Instagram {SITE_CONFIG.socials.instagramHandle}
            </a>
            <a
              href={`mailto:${SITE_CONFIG.socials.email}`}
              className="break-all text-[#15191A] transition-colors hover:text-[#635E94]"
            >
              {SITE_CONFIG.socials.email}
            </a>
            <Link
              href="/get-involved?tab=partner"
              className="text-[#15191A] transition-colors hover:text-[#635E94]"
            >
              Collaborate
            </Link>
          </nav>

          <nav aria-label="Legal" className="flex flex-col gap-2.5">
            <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E564E]">
              Fine print
            </p>
            <Link
              href="/privacy-policy"
              className="text-[#15191A] transition-colors hover:text-[#635E94]"
            >
              Privacy policy
            </Link>
            <Link
              href="/terms"
              className="text-[#15191A] transition-colors hover:text-[#635E94]"
            >
              Terms
            </Link>
            <Link
              href="/unsubscribe"
              className="text-[#15191A] transition-colors hover:text-[#635E94]"
            >
              Unsubscribe
            </Link>
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#15191A] pt-5 font-mono text-xs uppercase tracking-[0.08em]">
          <span className="flex items-center gap-3">
            <Image
              src="/logos/logo-transparent.png"
              alt="MIXTAPE CLUB® emblem"
              width={48}
              height={32}
              className="h-7 w-auto"
            />
            <span>
              MIXTAPE CLUB® · Chh. Sambhajinagar · © {new Date().getFullYear()}
            </span>
          </span>

          <a
            href="#top"
            className="text-[#15191A] transition-colors hover:text-[#635E94]"
          >
            End of Side B — rewind ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

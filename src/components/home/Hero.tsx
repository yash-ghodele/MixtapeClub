"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/site-config";

const STRING_POSITIONS = [
  "39.65%",
  "43.75%",
  "47.85%",
  "51.86%",
  "56.05%",
  "60.06%",
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="group/hero relative overflow-hidden bg-[#15191A] text-[#FFF7EE]">
      {/* Two-Column Press Play Hero */}
      <div className="editorial-container grid grid-cols-1 items-stretch gap-4 sm:gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Monumental Condensed Display Copy */}
        <div className="flex min-w-0 flex-col justify-center gap-6 pt-10 pb-2 sm:gap-7 sm:py-16 lg:col-span-7 lg:py-20">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A9AD] sm:text-xs"
          >
            Side A · Live music &amp; culture collective · Chh. Sambhajinagar
          </motion.p>

          <h1 className="flex flex-col font-display text-[clamp(3.75rem,11vw,10.75rem)] font-black uppercase leading-[0.84] tracking-[-0.01em] text-[#FFF7EE]">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="block"
            >
              Play it.
            </motion.span>
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="block"
            >
              Sing it.
            </motion.span>
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.19 }}
              className="block text-[#F6C83B]"
            >
              Feel it.
            </motion.span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="max-w-[52ch] font-sans text-base leading-relaxed text-[#D9D3CA] sm:text-[19px]"
          >
            {SITE_CONFIG.tagline} Open jams, acoustic nights and gigs where the
            audience is half the band.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.32 }}
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5"
          >
            <Button
              href="#now-playing"
              size="lg"
              className="w-full sm:w-auto"
            >
              Explore experiences ↗
            </Button>
            <Button
              href="#side-b"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Flip to Side B ↓
            </Button>
          </motion.div>
        </div>

        {/* Right: Real Mixtape Cassette Emblem + Extending Guitar Strings */}
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex min-w-0 items-center justify-center py-4 lg:col-span-5 lg:py-8"
        >
          <div className="relative flex w-full max-w-[340px] items-center self-stretch py-6 sm:max-w-[440px] lg:max-w-[480px]">
            {/* 6 luminous vertical guitar strings aligned to cassette bridge */}
            {STRING_POSITIONS.map((leftPos, idx) => (
              <div
                key={leftPos}
                className="pointer-events-none absolute -top-8 -bottom-4 w-[2px] motion-safe:animate-[string-pluck_0.4s_ease-out] motion-safe:group-hover/hero:animate-[string-pluck_0.35s_ease-in-out] lg:-top-48 lg:-bottom-10"
                style={{
                  left: `calc(${leftPos} - 1px)`,
                  animationDelay: `${idx * 40}ms`,
                  background:
                    "linear-gradient(to bottom, rgba(255,247,238,0), rgba(255,247,238,0.68) 35%, rgba(255,247,238,0.68) 70%, rgba(255,247,238,0))",
                }}
              />
            ))}

            <Image
              src="/logos/logo-transparent.png"
              alt="MIXTAPE CLUB cassette emblem with acoustic guitar strings"
              width={640}
              height={420}
              priority
              className="relative z-10 h-auto w-full -rotate-3 transition-transform duration-500 hover:rotate-0 drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
            />
          </div>
        </motion.div>
      </div>

      {/* Hero Bottom Liner Spec Bar */}
      <div className="editorial-container pb-10 sm:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-[#343B3F] pt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#A3A9AD] sm:text-xs">
          <span>Est. Oct 2026 // First pressing: Diwali Jam Night</span>
          <a
            href={SITE_CONFIG.socials.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FFF7EE] transition-colors hover:text-[#F6C83B]"
          >
            {SITE_CONFIG.socials.instagramHandle}
          </a>
          <span>{SITE_CONFIG.location}</span>
        </div>
      </div>
    </section>
  );
}

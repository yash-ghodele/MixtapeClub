"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { InteractiveCassetteCard } from "@/components/ui/CassetteReel";
import { SITE_CONFIG } from "@/lib/site-config";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[calc(100svh-6rem)] w-full flex-col justify-between overflow-hidden bg-[#0B0B0A] pt-8 pb-6 md:min-h-[92vh] md:pt-12 md:pb-8"
    >
      {/* Background real concert/jam photography */}
      <motion.div
        style={
          prefersReducedMotion ? undefined : { scale: mediaScale, y: mediaY }
        }
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/hero-concert.webp"
          alt="Live acoustic performance at an intimate MIXTAPE CLUB® gathering"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] opacity-80 md:object-center"
        />
      </motion.div>

      {/* Atmospheric layered dark vignettes + real cassette violet & warm amber stage glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0A] via-[#0B0B0A]/86 to-[#0B0B0A]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-[#0B0B0A]/25 to-[#0B0B0A]/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 h-[440px] w-[440px] rounded-full bg-[#F15B36]/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-[#8C7BB8]/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-50"
      />

      {/* Main Editorial Split Stage */}
      <div className="editorial-container relative z-10 my-auto grid grid-cols-1 items-center gap-10 py-6 lg:grid-cols-12 lg:py-10">
        {/* Left: Monumental Display Copy */}
        <div className="lg:col-span-7 xl:col-span-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-[2px] border border-[#9B89D9]/35 bg-[#141413]/88 px-3 py-1.5 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#F2B728]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FFF7EE] sm:text-[11px]">
              REAL VOICE · REAL EMOTIONS · UNFORGETTABLE LIGHTS
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.65rem,9vw,6.6rem)] uppercase leading-[0.91] tracking-[-0.025em] text-[#FFF7EE]">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
              className="block"
            >
              YOUR SOUNDTRACK.
            </motion.span>
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.13, ease: "easeOut" }}
              className="block"
            >
              OUR{" "}
              <span className="text-[#F15B36]">PLAYGROUND.</span>
            </motion.span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25, ease: "easeOut" }}
            className="mt-6 max-w-xl font-sans text-base leading-relaxed text-[#FFF7EE]/85 sm:text-lg"
          >
            An open room for local musicians, acoustic sessions, open mics, and
            live crowd jams. Bring your instrument, your voice, or just your
            vibes—{" "}
            <span className="font-medium text-[#F2B728]">
              {SITE_CONFIG.communityMotto}
            </span>
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.34, ease: "easeOut" }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5"
          >
            <Button href="/experiences" size="lg" className="w-full sm:w-auto">
              EXPLORE EXPERIENCES
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              href="#what-we-do"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              DISCOVER THE COLLECTIVE
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Button>
          </motion.div>
        </div>

        {/* Right: Real Interactive Mixtape Cassette Reel Deck + Quick Event Tile */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease: "easeOut" }}
          className="space-y-3 lg:col-span-5 xl:col-span-4"
        >
          <InteractiveCassetteCard />

          <Link
            href="/experiences/diwali-jamming-night-2026"
            className="group flex items-center gap-3.5 rounded-[4px] border border-[#FFF7EE]/12 bg-[#141413]/90 p-3 backdrop-blur-md transition-colors hover:border-[#F15B36]/60"
          >
            <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-[2px] border border-[#2A2A27]">
              <Image
                src="/images/diwali-jam/poster-reel.webp"
                alt="Diwali Jamming Night at MIXTAPE CLUB®"
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#9B89D9]">
                LAST ROOM RECAP
              </p>
              <p className="truncate font-heading text-sm font-bold uppercase text-[#FFF7EE] group-hover:text-[#F15B36]">
                DIWALI JAMMING NIGHT · 15 NOV
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F15B36] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </div>

      {/* Bottom Editorial Spec Strip */}
      <div className="editorial-container relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#FFF7EE]/12 pt-4 font-mono text-[10px] uppercase tracking-[0.11em] text-[#9E998E] sm:pt-5 sm:text-[11px]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-[#FFF7EE]">
            <MapPin className="h-3 w-3 text-[#F15B36]" aria-hidden="true" />
            {SITE_CONFIG.location}
          </span>
          <span className="hidden text-[#706C64] sm:inline">|</span>
          <span>{SITE_CONFIG.founded}</span>
          <span className="hidden text-[#706C64] md:inline">|</span>
          <span className="hidden text-[#9B89D9] md:inline">
            JAM · SING · PLAY · CONNECT
          </span>
        </div>

        <a
          href={SITE_CONFIG.socials.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#FFF7EE]/85 transition-colors hover:text-[#F15B36]"
        >
          <span>{SITE_CONFIG.socials.instagramHandle}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

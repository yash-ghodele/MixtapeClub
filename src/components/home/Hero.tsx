"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Disc3, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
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
      className="relative flex min-h-[calc(100svh-6rem)] w-full flex-col justify-between overflow-hidden bg-[#0B0B0A] pt-8 pb-6 md:min-h-[92vh] md:pt-14 md:pb-8"
    >
      {/* Background concert visual with scroll depth */}
      <motion.div
        style={
          prefersReducedMotion ? undefined : { scale: mediaScale, y: mediaY }
        }
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/hero-concert.webp"
          alt="Live indie music performance at an intimate MIXTAPE CLUB® gathering"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] opacity-85 md:object-center"
        />
      </motion.div>

      {/* Atmospheric layered dark editorial vignettes & warm spotlight glow */}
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
        className="pointer-events-none absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-[#F15B36]/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-50"
      />

      {/* Main Editorial Split Stage */}
      <div className="editorial-container relative z-10 my-auto grid grid-cols-1 items-end gap-10 py-6 lg:grid-cols-12 lg:py-10">
        {/* Left: Monumental Display Copy */}
        <div className="lg:col-span-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-[2px] border border-[#F15B36]/35 bg-[#141413]/85 px-3 py-1.5 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#F15B36]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F2EDE2] sm:text-[11px]">
              INDEPENDENT MUSIC &amp; CULTURE COLLECTIVE
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.65rem,9.5vw,6.85rem)] uppercase leading-[0.91] tracking-[-0.025em] text-[#F2EDE2]">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
              className="block"
            >
              WE DON&apos;T JUST
            </motion.span>
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.13, ease: "easeOut" }}
              className="block"
            >
              PLAY MUSIC.
            </motion.span>
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.21, ease: "easeOut" }}
              className="block"
            >
              WE CREATE{" "}
              <span className="text-[#F15B36]">MOMENTS.</span>
            </motion.span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28, ease: "easeOut" }}
            className="mt-6 max-w-xl font-sans text-base leading-relaxed text-[#F2EDE2]/82 sm:text-lg"
          >
            A room built around raw vocals, acoustic circles, open mics, and
            shared choruses.{" "}
            <span className="font-medium text-[#F2EDE2]">
              {SITE_CONFIG.communityMotto}
            </span>
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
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
              INSIDE THE COLLECTIVE
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Button>
          </motion.div>
        </div>

        {/* Right: Floating Analog Liner Card (Desktop Stage) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="hidden lg:col-span-4 lg:block"
        >
          <Link
            href="/experiences/diwali-jamming-night-2026"
            className="group block overflow-hidden rounded-[4px] border border-[#F2EDE2]/14 bg-[#141413]/90 p-3.5 backdrop-blur-md transition-colors duration-300 hover:border-[#F15B36]/60"
          >
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#9E998E]">
              <span className="flex items-center gap-1.5 text-[#D6EF69]">
                <Disc3 className="h-3.5 w-3.5 animate-spin [animation-duration:8s]" />
                TAPE ARCHIVE // VOL. 01
              </span>
              <span className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
                <span className="eq-bar h-3 w-0.5 bg-[#F15B36]" />
                <span className="eq-bar h-2.5 w-0.5 bg-[#F15B36] [animation-delay:0.25s]" />
                <span className="eq-bar h-3.5 w-0.5 bg-[#F15B36] [animation-delay:0.45s]" />
                <span className="eq-bar h-2 w-0.5 bg-[#F15B36] [animation-delay:0.15s]" />
              </span>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[#2A2A27]">
              <Image
                src="/images/diwali-jam/jam-stage-crowd.webp"
                alt="MIXTAPE CLUB® Diwali Jamming Night crowd and acoustic circle"
                fill
                sizes="32vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/85 via-transparent to-transparent"
              />
              <span className="absolute bottom-2.5 left-2.5 rounded-[2px] bg-[#0B0B0A]/85 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#F2EDE2]">
                15 NOV 2026 · 90+ IN THE ROOM
              </span>
            </div>

            <div className="mt-3.5 flex items-center justify-between">
              <div>
                <p className="font-heading text-base font-bold uppercase text-[#F2EDE2] transition-colors group-hover:text-[#F15B36]">
                  DIWALI JAMMING NIGHT
                </p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#9E998E]">
                  VIEW NIGHT RECAP &amp; GALLERY
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#F15B36] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>
        </motion.div>
      </div>

      {/* Bottom Editorial Spec Strip */}
      <div className="editorial-container relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#F2EDE2]/12 pt-4 font-mono text-[10px] uppercase tracking-[0.11em] text-[#9E998E] sm:pt-5 sm:text-[11px]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-[#F2EDE2]">
            <MapPin className="h-3 w-3 text-[#F15B36]" aria-hidden="true" />
            {SITE_CONFIG.location}
          </span>
          <span className="hidden text-[#706C64] sm:inline">|</span>
          <span>{SITE_CONFIG.founded}</span>
          <span className="hidden text-[#706C64] md:inline">|</span>
          <span className="hidden text-[#D6EF69] md:inline">
            OPEN MICS · ACOUSTIC · JAMS
          </span>
        </div>

        <a
          href={SITE_CONFIG.socials.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#F2EDE2]/85 transition-colors hover:text-[#F15B36]"
        >
          <span>{SITE_CONFIG.socials.instagramHandle}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

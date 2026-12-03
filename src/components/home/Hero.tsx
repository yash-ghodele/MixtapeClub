"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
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

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[calc(100svh-6rem)] w-full flex-col justify-between overflow-hidden bg-[#111111] pt-8 pb-6 md:min-h-[92vh] md:pt-16 md:pb-10"
    >
      {/* Full-bleed concert photography with controlled scroll scale */}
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
          className="object-cover object-[72%_center] md:object-center"
        />
      </motion.div>

      {/* Dark editorial vignettes for guaranteed headline legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/82 to-[#111111]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/65"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-45"
      />

      {/* Right-edge vertical editorial label */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-6 hidden -translate-y-1/2 rotate-90 origin-right xl:block"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F1EEE7]/45">
          {SITE_CONFIG.tagline}
        </span>
      </div>

      {/* Main content */}
      <div className="editorial-container relative z-10 my-auto py-8 md:py-12">
        <div className="max-w-4xl">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F15B36] sm:text-xs"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F15B36]" />
            INDEPENDENT MUSIC &amp; CULTURE COLLECTIVE
          </motion.p>

          <h1 className="font-display text-[40px] leading-[0.94] tracking-[-0.02em] uppercase text-[#F1EEE7] sm:text-[68px] md:text-[88px] lg:text-[112px]">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
              className="block"
            >
              WE DON&apos;T JUST
            </motion.span>
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
              className="block"
            >
              PLAY MUSIC.
            </motion.span>
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: "easeOut" }}
              className="block"
            >
              WE CREATE{" "}
              <span className="text-[#F15B36]">MOMENTS.</span>
            </motion.span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3, ease: "easeOut" }}
            className="mt-6 max-w-xl font-sans text-base leading-relaxed text-[#F1EEE7]/85 sm:text-lg"
          >
            A community built around music—live nights, open mics, acoustic
            sets, and interactive jam sessions.{" "}
            <span className="text-[#F1EEE7] font-medium">
              {SITE_CONFIG.communityMotto}
            </span>
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.38, ease: "easeOut" }}
            className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-3.5"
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
      </div>

      {/* Bottom editorial metadata bar */}
      <div className="editorial-container relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#F1EEE7]/12 pt-5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#8C8982]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="text-[#F1EEE7]">MIXTAPE CLUB®</span>
          <span>{SITE_CONFIG.location}</span>
          <span className="text-[#F15B36]">{SITE_CONFIG.founded}</span>
        </div>

        <a
          href={SITE_CONFIG.socials.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[#F1EEE7]/80 transition-colors hover:text-[#F15B36]"
        >
          <span>IG {SITE_CONFIG.socials.instagramHandle}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

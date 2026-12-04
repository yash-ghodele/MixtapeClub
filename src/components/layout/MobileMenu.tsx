"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/site-config";

interface MobileMenuProps {
  open: boolean;
  pathname: string;
  onClose: () => void;
}

const mobileLinks = [
  { index: "00", label: "HOME", sub: "Main Stage", href: "/" },
  { index: "01", label: "EXPERIENCES", sub: "Live Nights & Jams", href: "/experiences" },
  { index: "02", label: "COLLECTIVE", sub: "Our Story & Pillars", href: "/collective" },
  { index: "03", label: "ARTISTS", sub: "Community Voices", href: "/artists" },
  { index: "04", label: "CULTURE", sub: "The Mixtape Archive", href: "/culture" },
];

export function MobileMenu({ open, pathname, onClose }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#0B0B0A] px-5 py-5 text-[#F2EDE2] sm:py-6 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#2A2A27] pb-4">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-2.5"
            >
              <Image
                src="/logos/logo-mark-dark.webp"
                alt="MIXTAPE CLUB® cassette logo"
                width={42}
                height={26}
                className="h-6 w-auto"
              />
              <span className="font-heading text-base font-bold tracking-tight text-[#F2EDE2]">
                {SITE_CONFIG.brandName}
              </span>
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#2A2A27] bg-[#141413] text-[#F2EDE2] transition-colors hover:border-[#F15B36] hover:text-[#F15B36]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="my-auto py-6">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#706C64]">
              SIDE A // TRACKLIST NAVIGATION
            </p>
            <ul className="flex flex-col divide-y divide-[#2A2A27]/75 border-y border-[#2A2A27]/75">
              {mobileLinks.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.035 * idx, duration: 0.24 }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`group flex items-center justify-between py-3.5 transition-colors ${
                        isActive ? "text-[#F15B36]" : "text-[#F2EDE2]"
                      }`}
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-mono text-xs text-[#F15B36]">
                          {item.index}
                        </span>
                        <div>
                          <span className="block font-display text-3xl uppercase leading-none tracking-[-0.01em] group-hover:text-[#F15B36] sm:text-4xl">
                            {item.label}
                          </span>
                          <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.08em] text-[#706C64]">
                            {item.sub}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-[#706C64] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F15B36]" />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <div className="space-y-4 border-t border-[#2A2A27] pt-5">
            <Button
              href="/get-involved"
              onClick={onClose}
              className="w-full"
              size="lg"
            >
              JOIN THE CLUB
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#9E998E]">
              <a
                href={SITE_CONFIG.socials.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F15B36]"
              >
                IG {SITE_CONFIG.socials.instagramHandle} ↗
              </a>
              <Link
                href="/get-involved?tab=contact"
                onClick={onClose}
                className="hover:text-[#F15B36]"
              >
                BOOKINGS &amp; CONTACT ↗
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

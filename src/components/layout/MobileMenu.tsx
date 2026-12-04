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
  { label: "HOME", sub: "Main Stage", href: "/" },
  { label: "EXPERIENCES", sub: "The Next Tape & Archive", href: "/experiences" },
  { label: "COLLECTIVE", sub: "Side B — Liner Notes", href: "/collective" },
  { label: "ARTISTS", sub: "On This Tape", href: "/artists" },
  { label: "CULTURE", sub: "Rewind Archive", href: "/culture" },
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
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#15191A] px-6 py-5 text-[#FFF7EE] md:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#343B3F] pb-4">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-3"
            >
              <Image
                src="/logos/logo-transparent.png"
                alt="MIXTAPE CLUB® cassette emblem"
                width={44}
                height={28}
                className="h-7 w-auto"
              />
              <span className="font-stencil text-2xl font-black uppercase tracking-[0.02em]">
                MIXTAPE CLUB®
              </span>
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#343B3F] bg-[#1C2124] text-[#FFF7EE] transition-colors hover:border-[#F6C83B] hover:text-[#F6C83B]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="my-auto py-6">
            <ul className="flex flex-col divide-y divide-[#343B3F] border-y border-[#343B3F]">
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
                    transition={{ delay: 0.03 * idx, duration: 0.22 }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`group flex items-center justify-between py-3.5 transition-colors ${
                        isActive ? "text-[#F6C83B]" : "text-[#FFF7EE]"
                      }`}
                    >
                      <div>
                        <span className="block font-display text-4xl font-black uppercase leading-none group-hover:text-[#F6C83B]">
                          {item.label}
                        </span>
                        <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                          {item.sub}
                        </span>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-[#9C99C4] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F6C83B]" />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <div className="space-y-4 border-t border-[#343B3F] pt-5">
            <Button
              href="/get-involved"
              onClick={onClose}
              className="w-full"
              size="lg"
            >
              Join the club ↗
            </Button>

            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
              <a
                href={SITE_CONFIG.socials.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F6C83B]"
              >
                {SITE_CONFIG.socials.instagramHandle} ↗
              </a>
              <Link
                href="/get-involved?tab=contact"
                onClick={onClose}
                className="hover:text-[#F6C83B]"
              >
                BOOKINGS ↗
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

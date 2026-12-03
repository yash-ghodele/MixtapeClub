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
  { index: "01", label: "HOME", href: "/" },
  { index: "02", label: "EXPERIENCES", href: "/experiences" },
  { index: "03", label: "COLLECTIVE", href: "/collective" },
  { index: "04", label: "ARTISTS", href: "/artists" },
  { index: "05", label: "CULTURE", href: "/culture" },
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
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#111111] px-5 py-5 text-[#F1EEE7] sm:py-6 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#292929] pb-4">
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
              <span className="font-heading text-base font-bold tracking-tight text-[#F1EEE7]">
                {SITE_CONFIG.brandName}
              </span>
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#292929] text-[#F1EEE7] transition-colors hover:border-[#F15B36] hover:text-[#F15B36]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="my-auto py-8">
            <ul className="flex flex-col gap-3">
              {mobileLinks.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.25 }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`group flex items-baseline justify-between border-b border-[#292929]/70 py-2.5 transition-colors ${
                        isActive ? "text-[#F15B36]" : "text-[#F1EEE7]"
                      }`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-[#F15B36]">
                          {item.index}
                        </span>
                        <span className="font-display text-3xl uppercase tracking-[-0.01em] group-hover:text-[#F15B36] sm:text-4xl">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-[#777777] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F15B36]" />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <div className="space-y-4 border-t border-[#292929] pt-5">
            <Button
              href="/get-involved"
              onClick={onClose}
              className="w-full"
              size="lg"
            >
              JOIN THE CLUB
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#8C8982]">
              <a
                href={SITE_CONFIG.socials.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F15B36]"
              >
                INSTAGRAM ({SITE_CONFIG.socials.instagramHandle}) ↗
              </a>
              <Link
                href="/get-involved?tab=contact"
                onClick={onClose}
                className="hover:text-[#F15B36]"
              >
                CONTACT ↗
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

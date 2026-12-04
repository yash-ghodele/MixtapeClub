"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/site-config";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "h-[64px] border-b border-[#F2EDE2]/10 bg-[#0B0B0A]/85 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
            : "h-[74px] border-b border-[#F2EDE2]/6 bg-[#0B0B0A]/65 backdrop-blur-md"
        }`}
      >
        <div className="editorial-container flex h-full items-center justify-between gap-3 sm:gap-6">
          {/* Left: Official Cassette Mark + MIXTAPE CLUB® Wordmark */}
          <Link
            href="/"
            className="group flex min-w-0 shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F15B36] sm:gap-3"
          >
            <Image
              src="/logos/logo-mark-dark.webp"
              alt="MIXTAPE CLUB® logo"
              width={48}
              height={30}
              priority
              className="h-7 w-auto transition-transform duration-300 group-hover:scale-105 sm:h-8"
            />
            <div className="flex flex-col">
              <span className="font-heading text-base font-bold uppercase leading-none tracking-[-0.02em] text-[#F2EDE2] sm:text-lg">
                {SITE_CONFIG.brandName}
              </span>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-[#706C64] lg:block">
                CHHATRAPATI SAMBHAJINAGAR
              </span>
            </div>
          </Link>

          {/* Center: Desktop Tracklist Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-[2px] border border-[#2A2A27] bg-[#141413]/85 p-1 md:flex"
          >
            {SITE_CONFIG.navLinks.map((item, idx) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors lg:px-4 ${
                    isActive
                      ? "text-[#0B0B0A]"
                      : "text-[#9E998E] hover:text-[#F2EDE2]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-[2px] bg-[#F15B36]"
                    />
                  )}
                  <span
                    className={`relative z-10 text-[10px] ${
                      isActive ? "text-[#0B0B0A]/75" : "text-[#F15B36]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="relative z-10 font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Button
              href="/get-involved"
              size="sm"
              className="hidden md:inline-flex"
            >
              JOIN THE CLUB
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex min-h-10 items-center gap-2 rounded-[2px] border border-[#2A2A27] bg-[#141413] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#F2EDE2] transition-colors hover:border-[#F15B36] hover:text-[#F15B36] md:hidden"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#F15B36]" />
              <span>MENU</span>
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        pathname={pathname}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}

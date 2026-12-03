"use client";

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
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "h-[60px] border-b border-[#292929] bg-[#111111]/88 backdrop-blur-md"
            : "h-[72px] border-b border-transparent bg-[#111111]/45 backdrop-blur-[2px]"
        }`}
      >
        <div className="editorial-container flex h-full items-center justify-between gap-3 sm:gap-6">
          {/* Left: Official Cassette Mark + MIXTAPE CLUB® Wordmark */}
          <Link
            href="/"
            className="group flex min-w-0 shrink-0 items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F15B36] sm:gap-3"
          >
            <Image
              src="/logos/logo-mark-dark.webp"
              alt="MIXTAPE CLUB® logo"
              width={48}
              height={30}
              priority
              className="h-7 w-auto transition-transform duration-200 group-hover:scale-105 sm:h-8"
            />
            <span className="font-heading text-base font-bold uppercase tracking-[-0.02em] text-[#F1EEE7] sm:text-lg">
              {SITE_CONFIG.brandName}
            </span>
          </Link>

          {/* Center: Desktop Primary Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-9">
            {SITE_CONFIG.navLinks.map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
                    isActive
                      ? "text-[#F15B36]"
                      : "text-[#F1EEE7]/85 hover:text-[#F1EEE7]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#F15B36] transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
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
              className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-[#2E2E2E] bg-[#171717]/80 px-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#F1EEE7] transition-colors hover:border-[#F15B36] hover:text-[#F15B36] md:hidden"
            >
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

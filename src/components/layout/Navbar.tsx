"use client";

import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/site-config";

export function Navbar() {
  const pathname = usePathname();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
      } else {
        setScrollProgress(0);
      }
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [pathname]);

  const pctWidth = Math.max(4, Math.round(scrollProgress * 100));
  const tapeMinute = String(Math.round(scrollProgress * 90)).padStart(3, "0");

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          scrolled
            ? "border-b border-[#343B3F] bg-[#15191A]/92 backdrop-blur-md"
            : "bg-[#15191A]/85 backdrop-blur-sm"
        }`}
      >
        <div className="editorial-container flex flex-col gap-3.5 pt-4 pb-3 sm:pt-5 sm:pb-3.5">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Emblem + Big Shoulders Stencil Wordmark */}
            <Link
              href="/"
              className="group flex min-w-0 shrink-0 items-center gap-3 text-[#FFF7EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6C83B]"
            >
              <Image
                src="/logos/logo-transparent.png"
                alt="MIXTAPE CLUB® cassette emblem"
                width={52}
                height={34}
                priority
                className="h-7 w-auto transition-transform duration-300 group-hover:-rotate-3 sm:h-9"
              />
              <span className="font-stencil text-2xl font-black uppercase leading-none tracking-[0.02em] sm:text-[28px]">
                MIXTAPE CLUB
                <sup className="ml-0.5 font-mono text-[10px] font-normal sm:text-[11px]">
                  ®
                </sup>
              </span>
            </Link>

            {/* Desktop Main Nav */}
            <nav
              aria-label="Main"
              className="hidden items-center gap-6 font-mono text-[13px] uppercase tracking-[0.08em] md:flex lg:gap-7"
            >
              {SITE_CONFIG.navLinks.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`transition-colors ${
                      isActive
                        ? "text-[#F6C83B]"
                        : "text-[#FFF7EE] hover:text-[#F6C83B]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <Button href="/get-involved" size="sm">
                Join the club
              </Button>
            </nav>

            {/* Mobile Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex min-h-10 items-center gap-2 rounded-[4px] border border-[#343B3F] bg-[#1C2124] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.08em] text-[#FFF7EE] transition-colors hover:border-[#F6C83B] hover:text-[#F6C83B] md:hidden"
            >
              <span>MENU</span>
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Live Tape Counter / Scroll Progress */}
          <div
            aria-hidden="true"
            className="flex items-center gap-3.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A9AD] sm:text-[11px]"
          >
            <span className="tabular-nums text-[#F6C83B]">{tapeMinute}</span>
            <div className="relative h-[2px] flex-1 bg-[#343B3F]">
              <div
                className="absolute top-0 left-0 h-[2px] bg-[#F6C83B] transition-[width] duration-75"
                style={{ width: `${pctWidth}%` }}
              />
              <div
                className="absolute -top-[4px] h-[10px] w-[10px] -translate-x-1/2 rounded-full border-2 border-[#F6C83B] bg-[#15191A] transition-[left] duration-75"
                style={{ left: `${pctWidth}%` }}
              />
            </div>
            <span className="tabular-nums">090</span>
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

"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { trackAnalyticsEvent } from "@/lib/analytics/gtag";
import type { GalleryMediaDoc } from "@/types/content";

interface LightboxModalProps {
  items: GalleryMediaDoc[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const activeItem = activeIndex !== null ? items[activeIndex] : undefined;
  const activeItemId = activeItem?.id || "";
  const activeItemCategory = activeItem?.category || "";
  const totalItems = items.length;

  useEffect(() => {
    if (activeIndex === null) return;
    trackAnalyticsEvent("gallery_lightbox_open", {
      media_id: activeItemId,
      category: activeItemCategory,
    });
    closeRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % totalItems);
      }
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + totalItems) % totalItems);
      }
    };

    document.addEventListener("keydown", handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [
    activeIndex,
    activeItemId,
    activeItemCategory,
    totalItems,
    onChangeIndex,
    onClose,
  ]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image viewer"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#111111]/95 p-4 backdrop-blur-md sm:p-8"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#8C8982]">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")} · {item.category}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#2E2E2E] bg-[#171717] text-[#F1EEE7] hover:border-[#F15B36] hover:text-[#F15B36]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Media Frame */}
      <div
        className="relative my-4 flex flex-1 items-center justify-center"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = endX - touchStartX.current;
          if (Math.abs(delta) > 45) {
            onChangeIndex(
              delta < 0
                ? (activeIndex + 1) % items.length
                : (activeIndex - 1 + items.length) % items.length
            );
          }
          touchStartX.current = null;
        }}
      >
        <button
          type="button"
          onClick={() =>
            onChangeIndex((activeIndex - 1 + items.length) % items.length)
          }
          aria-label="Previous image"
          className="absolute left-1 z-10 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#2E2E2E] bg-[#171717]/75 text-[#F1EEE7] backdrop-blur-sm hover:border-[#F15B36] hover:text-[#F15B36] sm:left-2 sm:h-11 sm:w-11"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="relative h-[52vh] w-full max-w-4xl sm:h-[65vh]">
          <Image
            src={item.url}
            alt={item.caption || "MIXTAPE CLUB® moment"}
            fill
            sizes="90vw"
            className="object-contain"
          />
        </div>

        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
          aria-label="Next image"
          className="absolute right-1 z-10 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#2E2E2E] bg-[#171717]/75 text-[#F1EEE7] backdrop-blur-sm hover:border-[#F15B36] hover:text-[#F15B36] sm:right-2 sm:h-11 sm:w-11"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Caption Footer */}
      <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-4 border-t border-[#292929] pt-4">
        <div>
          {item.caption && (
            <p className="font-sans text-sm text-[#F1EEE7]">{item.caption}</p>
          )}
          {item.photographerCredit && (
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#8C8982]">
              CREDIT: {item.photographerCredit}
            </p>
          )}
        </div>
        {item.eventSlug && (
          <Link
            href={`/experiences/${item.eventSlug}`}
            onClick={onClose}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#F15B36] hover:underline"
          >
            <span>VIEW THIS EXPERIENCE</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}

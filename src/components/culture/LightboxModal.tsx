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
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#0B0B0A]/96 p-4 backdrop-blur-md sm:p-6 md:p-8"
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4">
        <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#9E998E]">
          FRAME {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")} ·{" "}
          <span className="text-[#F15B36]">{item.category}</span>
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#2A2A27] bg-[#141413] text-[#F2EDE2] transition-colors hover:border-[#F15B36] hover:text-[#F15B36] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Media Frame */}
      <div
        className="relative mx-auto my-3 flex w-full max-w-5xl flex-1 items-center justify-center"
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
          className="absolute left-1 z-10 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#2A2A27] bg-[#141413]/85 text-[#F2EDE2] backdrop-blur-sm transition-colors hover:border-[#F15B36] hover:text-[#F15B36] cursor-pointer sm:left-2 sm:h-11 sm:w-11"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="relative h-[46vh] w-full max-w-4xl sm:h-[58vh]">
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
          className="absolute right-1 z-10 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#2A2A27] bg-[#141413]/85 text-[#F2EDE2] backdrop-blur-sm transition-colors hover:border-[#F15B36] hover:text-[#F15B36] cursor-pointer sm:right-2 sm:h-11 sm:w-11"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Caption + Filmstrip */}
      <div className="mx-auto w-full max-w-5xl space-y-4 border-t border-[#2A2A27] pt-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            {item.caption && (
              <p className="font-sans text-sm text-[#F2EDE2]">{item.caption}</p>
            )}
            {item.photographerCredit && (
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#9E998E]">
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

        {/* Contact Sheet Filmstrip */}
        {items.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {items.map((thumb, idx) => (
              <button
                key={thumb.id}
                type="button"
                onClick={() => onChangeIndex(idx)}
                aria-label={`View frame ${idx + 1}`}
                className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-[2px] border transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "border-[#F15B36] opacity-100 ring-1 ring-[#F15B36]"
                    : "border-[#2A2A27] opacity-55 hover:opacity-90"
                }`}
              >
                <Image
                  src={thumb.url}
                  alt={thumb.caption || `Thumbnail ${idx + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LightboxModal } from "@/components/culture/LightboxModal";
import { Reveal } from "@/components/ui/Reveal";
import type { GalleryMediaDoc } from "@/types/content";

export function GalleryPreview({ items }: { items: GalleryMediaDoc[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const preview = items.slice(0, 6);

  return (
    <section
      id="moments"
      className="bg-[#15191A] pb-20 text-[#FFF7EE] md:pb-28"
    >
      <div className="editorial-container flex flex-col gap-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#9C99C4]">
              The moments
            </p>
            <h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] font-black uppercase leading-[0.9] text-[#FFF7EE]">
              Rewind the tape
            </h2>
          </div>

          <Link
            href="/culture"
            className="font-mono text-xs uppercase tracking-[0.08em] text-[#FFF7EE] transition-colors hover:text-[#F6C83B] sm:text-[13px]"
          >
            Open the Mixtape Archive →
          </Link>
        </Reveal>

        {/* Dense Liner Notes Bento Collage */}
        <div className="grid auto-rows-[210px] grid-flow-dense grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((item, idx) => {
            const isTall = idx === 0 || idx === 2;
            const isIndigoHighlight = idx === 2;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[6px] border p-4 text-left transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C83B] ${
                  isTall ? "sm:row-span-2" : ""
                } ${
                  isIndigoHighlight
                    ? "border-[#9C99C4]/50 bg-[#635E94]"
                    : "border-[#343B3F] bg-[#272D30]"
                }`}
              >
                <Image
                  src={item.url}
                  alt={item.caption || "MIXTAPE CLUB® moment"}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                    isIndigoHighlight ? "mix-blend-luminosity opacity-80" : ""
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15191A]/90 via-transparent to-[#15191A]/35"
                />

                <span className="relative z-10 inline-flex w-fit rounded-[2px] bg-[#15191A]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#F6C83B]">
                  {item.category}
                </span>

                <div className="relative z-10 flex items-end justify-between gap-3">
                  <p className="line-clamp-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#FFF7EE]">
                    {item.eventTitle || item.caption || "Diwali Jam Night"}
                  </p>
                  <span className="shrink-0 font-mono text-[11px] text-[#9C99C4]">
                    ↗
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <LightboxModal
        items={preview}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}

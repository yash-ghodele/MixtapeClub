"use client";

import { Maximize2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { LightboxModal } from "@/components/culture/LightboxModal";
import type { GalleryMediaDoc } from "@/types/content";

export function MasonryGallery({ items }: { items: GalleryMediaDoc[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="columns-2 gap-3 space-y-3 md:columns-3 md:gap-4 md:space-y-4">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-[4px] border border-[#2A2A27] bg-[#141413] text-left transition-colors duration-200 hover:border-[#F15B36]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15B36] cursor-pointer"
          >
            <Image
              src={item.url}
              alt={item.caption || "MIXTAPE CLUB® archive photo"}
              width={item.width}
              height={item.height}
              sizes="(max-width: 768px) 50vw, 33vw"
              className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/90 via-transparent to-transparent opacity-65 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 right-2.5 hidden h-7 w-7 items-center justify-center rounded-[2px] bg-[#0B0B0A]/80 text-[#F2EDE2] opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:inline-flex"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-2.5 transition-opacity duration-200 sm:p-3 md:opacity-0 md:group-hover:opacity-100">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#F15B36]">
                {String(idx + 1).padStart(2, "0")} · {item.category}
              </p>
              {item.caption && (
                <p className="mt-0.5 hidden line-clamp-2 font-sans text-xs text-[#F2EDE2] sm:block">
                  {item.caption}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      <LightboxModal
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}

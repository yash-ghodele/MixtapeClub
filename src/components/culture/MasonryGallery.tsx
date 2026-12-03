"use client";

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
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-[4px] border border-[#292929] bg-[#171717] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15B36] cursor-pointer"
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
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#F15B36]">
                {item.category}
              </p>
              {item.caption && (
                <p className="mt-0.5 line-clamp-2 font-sans text-xs text-[#F1EEE7]">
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

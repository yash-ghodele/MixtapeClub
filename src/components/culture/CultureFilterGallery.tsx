"use client";

import { useState } from "react";
import { MasonryGallery } from "@/components/culture/MasonryGallery";
import type { GalleryCategory, GalleryMediaDoc } from "@/types/content";

const CATEGORIES: { key: "all" | GalleryCategory; label: string }[] = [
  { key: "all", label: "ALL MOMENTS" },
  { key: "live", label: "LIVE" },
  { key: "crowd", label: "CROWD" },
  { key: "backstage", label: "BACKSTAGE" },
  { key: "portraits", label: "PORTRAITS" },
];

export function CultureFilterGallery({ items }: { items: GalleryMediaDoc[] }) {
  const [category, setCategory] = useState<"all" | GalleryCategory>("all");

  const filtered =
    category === "all"
      ? items
      : items.filter((item) => item.category === category);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const count =
            c.key === "all"
              ? items.length
              : items.filter((i) => i.category === c.key).length;

          return (
            <button
              key={c.key}
              type="button"
              onClick={() => setCategory(c.key)}
              className={`inline-flex items-center gap-2 rounded-[4px] border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer transition-colors sm:px-4 sm:text-xs sm:tracking-[0.08em] ${
                category === c.key
                  ? "border-[#F6C83B] bg-[#F6C83B] font-medium text-[#15191A]"
                  : "border-[#343B3F] bg-[#1C2124] text-[#FFF7EE] hover:border-[#F6C83B]/60"
              }`}
            >
              <span>{c.label}</span>
              <span
                className={`rounded-[2px] px-1.5 py-0.5 text-[10px] ${
                  category === c.key
                    ? "bg-[#15191A]/15 text-[#15191A]"
                    : "bg-[#272D30] text-[#9C99C4]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <MasonryGallery items={filtered} />
    </div>
  );
}

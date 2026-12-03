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
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setCategory(c.key)}
            className={`rounded-[2px] border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer transition-colors sm:px-4 sm:text-xs sm:tracking-[0.08em] ${
              category === c.key
                ? "border-[#F15B36] bg-[#F15B36] font-medium text-[#111111]"
                : "border-[#292929] bg-[#171717] text-[#F1EEE7]/80 hover:border-[#3D3D3D]"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <MasonryGallery items={filtered} />
    </div>
  );
}

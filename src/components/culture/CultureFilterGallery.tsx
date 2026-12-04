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
              className={`inline-flex items-center gap-2 rounded-[2px] border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer transition-colors sm:px-4 sm:text-xs sm:tracking-[0.08em] ${
                category === c.key
                  ? "border-[#F15B36] bg-[#F15B36] font-medium text-[#0B0B0A]"
                  : "border-[#2A2A27] bg-[#141413] text-[#F2EDE2]/85 hover:border-[#F15B36]/50"
              }`}
            >
              <span>{c.label}</span>
              <span
                className={`rounded-[2px] px-1.5 py-0.5 text-[10px] ${
                  category === c.key
                    ? "bg-[#0B0B0A]/15 text-[#0B0B0A]"
                    : "bg-[#1C1C1A] text-[#9E998E]"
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

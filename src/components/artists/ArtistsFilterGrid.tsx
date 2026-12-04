"use client";

import { useMemo, useState } from "react";
import { ArtistCard } from "@/components/artists/ArtistCard";
import type { ArtistDoc } from "@/types/artist";

export function ArtistsFilterGrid({ artists }: { artists: ArtistDoc[] }) {
  const [selectedGenre, setSelectedGenre] = useState<string>("all");

  const genres = useMemo(() => {
    const set = new Set<string>();
    artists.forEach((a) => a.genres.forEach((g) => set.add(g)));
    return Array.from(set);
  }, [artists]);

  const filtered =
    selectedGenre === "all"
      ? artists
      : artists.filter((a) => a.genres.includes(selectedGenre));

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedGenre("all")}
          className={`inline-flex items-center gap-2 rounded-[4px] border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer sm:px-4 sm:text-xs sm:tracking-[0.08em] ${
            selectedGenre === "all"
              ? "border-[#F6C83B] bg-[#F6C83B] font-medium text-[#15191A]"
              : "border-[#343B3F] bg-[#1C2124] text-[#FFF7EE] hover:border-[#F6C83B]/60"
          }`}
        >
          <span>ALL ARTISTS</span>
          <span
            className={`rounded-[2px] px-1.5 py-0.5 text-[10px] ${
              selectedGenre === "all"
                ? "bg-[#15191A]/15 text-[#15191A]"
                : "bg-[#272D30] text-[#9C99C4]"
            }`}
          >
            {artists.length}
          </span>
        </button>

        {genres.map((genre) => (
          <button
            key={genre}
            type="button"
            onClick={() => setSelectedGenre(genre)}
            className={`rounded-[4px] border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer sm:px-4 sm:text-xs sm:tracking-[0.08em] ${
              selectedGenre === genre
                ? "border-[#F6C83B] bg-[#F6C83B] font-medium text-[#15191A]"
                : "border-[#343B3F] bg-[#1C2124] text-[#FFF7EE] hover:border-[#F6C83B]/60"
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((artist) => (
          <ArtistCard key={artist.id} artist={artist} />
        ))}
      </div>
    </div>
  );
}

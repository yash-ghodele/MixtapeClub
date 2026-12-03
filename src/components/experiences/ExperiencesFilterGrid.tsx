"use client";

import { useState } from "react";
import { EventCard } from "@/components/experiences/EventCard";
import type { EventDoc } from "@/types/event";

export function ExperiencesFilterGrid({ events }: { events: EventDoc[] }) {
  const [filter, setFilter] = useState<"all" | "upcoming" | "past">("all");

  const filtered = events.filter((ev) => {
    if (filter === "upcoming") return ev.bookingStatus !== "past";
    if (filter === "past") return ev.bookingStatus === "past";
    return true;
  });

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {(
          [
            { key: "all", label: "ALL EXPERIENCES" },
            { key: "upcoming", label: "UPCOMING" },
            { key: "past", label: "PAST ARCHIVE" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`rounded-[2px] border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer transition-colors sm:px-4 sm:text-xs sm:tracking-[0.08em] ${
              filter === tab.key
                ? "border-[#F15B36] bg-[#F15B36] font-medium text-[#111111]"
                : "border-[#292929] bg-[#171717] text-[#F1EEE7]/80 hover:border-[#3D3D3D]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[4px] border border-[#292929] bg-[#171717] p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#F15B36]">
            NOTHING LISTED HERE YET
          </p>
          <p className="mt-2 font-sans text-sm text-[#8C8982]">
            New experiences are announced first on our updates list and @mixtapeclub.live.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ev) => (
            <EventCard key={ev.id} event={ev} />
          ))}
        </div>
      )}
    </div>
  );
}

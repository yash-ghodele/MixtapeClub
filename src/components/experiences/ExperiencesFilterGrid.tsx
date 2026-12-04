"use client";

import { useState } from "react";
import { EventCard } from "@/components/experiences/EventCard";
import type { EventDoc } from "@/types/event";

export function ExperiencesFilterGrid({ events }: { events: EventDoc[] }) {
  const [filter, setFilter] = useState<"all" | "upcoming" | "past">("all");

  const upcomingCount = events.filter((e) => e.bookingStatus !== "past").length;
  const pastCount = events.filter((e) => e.bookingStatus === "past").length;

  const filtered = events.filter((ev) => {
    if (filter === "upcoming") return ev.bookingStatus !== "past";
    if (filter === "past") return ev.bookingStatus === "past";
    return true;
  });

  const tabs = [
    { key: "all" as const, label: "ALL TAPES", count: events.length },
    { key: "upcoming" as const, label: "NOW PLAYING", count: upcomingCount },
    { key: "past" as const, label: "REWIND ARCHIVE", count: pastCount },
  ];

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`inline-flex items-center gap-2 rounded-[4px] border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer sm:px-4 sm:text-xs sm:tracking-[0.08em] ${
              filter === tab.key
                ? "border-[#F6C83B] bg-[#F6C83B] font-medium text-[#15191A]"
                : "border-[#343B3F] bg-[#1C2124] text-[#FFF7EE] hover:border-[#F6C83B]/60"
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`rounded-[2px] px-1.5 py-0.5 text-[10px] ${
                filter === tab.key
                  ? "bg-[#15191A]/15 text-[#15191A]"
                  : "bg-[#272D30] text-[#9C99C4]"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[6px] border border-[#343B3F] bg-[#1C2124] p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F6C83B]">
            NOTHING LISTED HERE YET
          </p>
          <p className="mt-2 font-sans text-sm text-[#A3A9AD]">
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

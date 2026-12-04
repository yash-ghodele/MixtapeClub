"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";

interface MixtapeCassetteProps {
  spinning?: boolean;
  className?: string;
}

/**
 * Custom vector Mixtape Club cassette modeled on the official brand mark:
 * dark matte shell, lavender-violet tape waves, acoustic gold soundhole,
 * 5 vertical guitar strings, and twin spinning ivory reels.
 */
export function MixtapeCassetteArtwork({
  spinning = true,
  className = "",
}: MixtapeCassetteProps) {
  return (
    <svg
      viewBox="0 0 360 228"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="MIXTAPE CLUB® cassette reel graphic"
    >
      {/* Outer cassette shell */}
      <rect
        x="4"
        y="4"
        width="352"
        height="220"
        rx="14"
        fill="#131418"
        stroke="#FFF7EE"
        strokeOpacity="0.22"
        strokeWidth="2.5"
      />

      {/* Four corner tape screws */}
      <circle cx="22" cy="22" r="6" fill="#FFF7EE" />
      <circle cx="338" cy="22" r="6" fill="#FFF7EE" />
      <circle cx="22" cy="206" r="6" fill="#FFF7EE" />
      <circle cx="338" cy="206" r="6" fill="#FFF7EE" />

      {/* Cassette label window */}
      <clipPath id="mixtape-window-clip">
        <rect x="28" y="34" width="304" height="110" rx="10" />
      </clipPath>

      <g clipPath="url(#mixtape-window-clip)">
        <rect x="28" y="34" width="304" height="110" fill="#8C7BB8" />
        {/* Layered lavender-to-deep-indigo sound waves */}
        <path
          d="M28 52 C88 32, 130 96, 198 76 C252 60, 290 42, 332 54 L332 144 L28 144 Z"
          fill="#6C5AA1"
        />
        <path
          d="M170 144 C215 92, 268 78, 332 82 L332 144 Z"
          fill="#4A3E78"
        />
        {/* Warm ivory cream wave corner matching logo */}
        <path
          d="M28 74 C58 76, 86 124, 128 144 L28 144 Z"
          fill="#FFF7EE"
        />

        {/* Center gold soundhole */}
        <circle cx="180" cy="89" r="30" fill="#131418" />
        <circle
          cx="180"
          cy="89"
          r="24"
          stroke="#F2B728"
          strokeWidth="4"
        />

        {/* 5 vertical acoustic guitar strings */}
        <line x1="154" y1="34" x2="154" y2="144" stroke="#FFF7EE" strokeWidth="2.5" />
        <line x1="167" y1="34" x2="167" y2="144" stroke="#FFF7EE" strokeWidth="2.5" />
        <line x1="180" y1="34" x2="180" y2="144" stroke="#FFF7EE" strokeWidth="2.5" />
        <line x1="193" y1="34" x2="193" y2="144" stroke="#FFF7EE" strokeWidth="2.5" />
        <line x1="206" y1="34" x2="206" y2="144" stroke="#FFF7EE" strokeWidth="2.5" />
      </g>

      <rect
        x="28"
        y="34"
        width="304"
        height="110"
        rx="10"
        stroke="#FFF7EE"
        strokeOpacity="0.16"
        strokeWidth="1.5"
      />

      {/* Left Spinning Reel */}
      <g
        style={{
          transformOrigin: "98px 89px",
        }}
        className={spinning ? "animate-[spin_6s_linear_infinite] motion-reduce:animate-none" : ""}
      >
        <circle cx="98" cy="89" r="24" fill="#FFF7EE" />
        <circle cx="98" cy="89" r="14" fill="#131418" />
        {/* Reel teeth */}
        <rect x="96" y="73" width="4" height="6" rx="1" fill="#FFF7EE" />
        <rect x="96" y="99" width="4" height="6" rx="1" fill="#FFF7EE" />
        <rect x="82" y="87" width="6" height="4" rx="1" fill="#FFF7EE" />
        <rect x="108" y="87" width="6" height="4" rx="1" fill="#FFF7EE" />
      </g>

      {/* Right Spinning Reel */}
      <g
        style={{
          transformOrigin: "262px 89px",
        }}
        className={spinning ? "animate-[spin_6s_linear_infinite] motion-reduce:animate-none" : ""}
      >
        <circle cx="262" cy="89" r="24" fill="#FFF7EE" />
        <circle cx="262" cy="89" r="14" fill="#131418" />
        {/* Reel teeth */}
        <rect x="260" y="73" width="4" height="6" rx="1" fill="#FFF7EE" />
        <rect x="260" y="99" width="4" height="6" rx="1" fill="#FFF7EE" />
        <rect x="246" y="87" width="6" height="4" rx="1" fill="#FFF7EE" />
        <rect x="272" y="87" width="6" height="4" rx="1" fill="#FFF7EE" />
      </g>

      {/* Bottom trapezoidal capstan plate */}
      <path d="M88 164 H272 L292 224 H68 Z" fill="#FFF7EE" />
      <circle cx="116" cy="198" r="6" fill="#131418" />
      <circle cx="244" cy="198" r="6" fill="#131418" />
      <rect x="150" y="195" width="60" height="6" rx="2" fill="#131418" />
    </svg>
  );
}

/**
 * Compact dual-reel + symmetric waveform motif from Story Post / 2nd Post design refs.
 */
export function WaveformSnippet({
  active = true,
  className = "",
}: {
  active?: boolean;
  className?: string;
}) {
  const heights = [6, 12, 18, 10, 22, 14, 8, 16, 10];
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center gap-[3px] ${className}`}
    >
      {heights.map((h, i) => (
        <span
          key={i}
          className={`w-[2px] rounded-full bg-current ${
            active ? "eq-bar" : "opacity-60"
          }`}
          style={{
            height: `${h}px`,
            animationDelay: active ? `${(i * 0.11).toFixed(2)}s` : undefined,
          }}
        />
      ))}
    </span>
  );
}

/**
 * Interactive Hero Mixtape Deck card combining spinning reels, waveform bars,
 * and quick tape liner specs.
 */
export function InteractiveCassetteCard() {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="overflow-hidden rounded-[4px] border border-[#FFF7EE]/15 bg-[#131418]/92 p-4 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
      <div className="mb-3 flex items-center justify-between border-b border-[#FFF7EE]/10 pb-2.5 font-mono text-[10px] uppercase tracking-[0.12em]">
        <span className="flex items-center gap-2 text-[#A78BFA]">
          <span
            className={`h-2 w-2 rounded-full ${
              playing ? "bg-[#F2B728] animate-pulse" : "bg-[#706C64]"
            }`}
          />
          SIDE A // MIXTAPE DECK
        </span>
        <WaveformSnippet active={playing} className="text-[#F2B728]" />
      </div>

      <MixtapeCassetteArtwork spinning={playing} className="w-full h-auto" />

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#FFF7EE]/10 pt-3">
        <div className="min-w-0">
          <p className="truncate font-heading text-sm font-bold uppercase text-[#FFF7EE]">
            JAM · SING · PLAY · CONNECT
          </p>
          <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.08em] text-[#9E998E]">
            CHHATRAPATI SAMBHAJINAGAR · EST. OCT 2026
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause cassette reel" : "Spin cassette reel"}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[2px] border border-[#F2B728]/45 bg-[#F2B728]/12 px-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[#F2B728] transition-colors hover:bg-[#F2B728] hover:text-[#0B0B0A] cursor-pointer"
        >
          {playing ? (
            <>
              <Pause className="h-3 w-3" />
              <span>SPINNING</span>
            </>
          ) : (
            <>
              <Play className="h-3 w-3" />
              <span>SPIN</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

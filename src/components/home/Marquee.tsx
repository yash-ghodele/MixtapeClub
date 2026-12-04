import { WaveformSnippet } from "@/components/ui/CassetteReel";

const MARQUEE_ITEMS = [
  { text: "JAM · SING · PLAY · CONNECT", accent: "orange" as const },
  { text: "REAL VOICE · REAL EMOTIONS · UNFORGETTABLE LIGHTS", accent: "cream" as const },
  { text: "THE MUSIC. THE PEOPLE. THE FEELING.", accent: "violet" as const },
  { text: "PLAY IT. SING IT. FEEL IT.", accent: "gold" as const },
];

const colorClasses = {
  orange: "text-[#F15B36]",
  cream: "text-[#FFF7EE]",
  violet: "text-[#9B89D9]",
  gold: "text-[#F2B728]",
};

function MarqueeSequence() {
  return (
    <div className="flex shrink-0 items-center">
      {MARQUEE_ITEMS.map((item) => (
        <span key={item.text} className="flex items-center">
          <span
            className={`px-5 font-display text-2xl tracking-[0.04em] sm:px-7 sm:text-3xl md:text-4xl ${colorClasses[item.accent]}`}
          >
            {item.text}
          </span>
          <WaveformSnippet active={false} className="text-[#9B89D9]" />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section
      aria-label="Collective values"
      className="marquee-wrapper relative overflow-hidden border-y border-[#2A2A27] bg-[#141413] py-4 sm:py-5"
    >
      <p className="sr-only">
        Jam, sing, play, connect. Real voice, real emotions, unforgettable
        lights. Play it, sing it, feel it.
      </p>
      <div aria-hidden="true" className="animate-marquee">
        <MarqueeSequence />
        <MarqueeSequence />
        <MarqueeSequence />
        <MarqueeSequence />
      </div>
    </section>
  );
}

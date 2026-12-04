const MARQUEE_ITEMS = [
  { text: "PLAY IT. SING IT. FEEL IT.", accent: true },
  { text: "LIVE MUSIC NIGHTS", accent: false },
  { text: "OPEN MICS", accent: false },
  { text: "ACOUSTIC CIRCLES", accent: false },
  { text: "INTERACTIVE JAMS", accent: false },
  { text: "CHHATRAPATI SAMBHAJINAGAR", accent: true },
];

function MarqueeSequence() {
  return (
    <div className="flex shrink-0 items-center">
      {MARQUEE_ITEMS.map((item) => (
        <span key={item.text} className="flex items-center">
          <span
            className={`px-5 font-display text-2xl tracking-[0.04em] sm:px-7 sm:text-3xl md:text-4xl ${
              item.accent ? "text-[#F15B36]" : "text-[#F2EDE2]"
            }`}
          >
            {item.text}
          </span>
          <span
            aria-hidden="true"
            className="font-mono text-xs text-[#D6EF69] sm:text-sm"
          >
            ✦
          </span>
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
        Play it, sing it, feel it. Live music nights, open mics, acoustic circles,
        and interactive jams in Chhatrapati Sambhajinagar.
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

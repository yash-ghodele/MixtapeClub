const MARQUEE_WORDS = ["MUSIC", "PEOPLE", "EXPERIENCES", "CULTURE"];

function MarqueeSequence() {
  return (
    <div className="flex shrink-0 items-center">
      {MARQUEE_WORDS.map((word) => (
        <span key={word} className="flex items-center">
          <span className="px-5 font-display text-2xl tracking-[0.04em] text-[#F1EEE7] sm:px-7 sm:text-3xl md:text-4xl">
            {word}
          </span>
          <span
            aria-hidden="true"
            className="text-lg font-bold text-[#F15B36] sm:text-xl"
          >
            •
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
      className="marquee-wrapper relative overflow-hidden border-y border-[#292929] bg-[#171717] py-4 sm:py-5"
    >
      <p className="sr-only">Music, People, Experiences, Culture.</p>
      <div aria-hidden="true" className="animate-marquee">
        <MarqueeSequence />
        <MarqueeSequence />
        <MarqueeSequence />
        <MarqueeSequence />
      </div>
    </section>
  );
}

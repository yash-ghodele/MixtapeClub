import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PILLARS } from "@/lib/site-config";

export function Pillars() {
  return (
    <section
      id="what-we-do"
      className="bg-[#15191A] py-20 text-[#FFF7EE] md:py-28"
    >
      <div className="editorial-container flex flex-wrap gap-12">
        {/* Left Sticky Intro */}
        <Reveal className="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#9C99C4]">
            What we do
          </p>
          <h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] font-black uppercase leading-[0.9] text-[#FFF7EE]">
            Four tracks,
            <br />
            one tape
          </h2>
          <p className="max-w-[40ch] font-sans text-base leading-relaxed text-[#A3A9AD] sm:text-[17px]">
            Mixtape Club is a live-music collective, an artist home, a creative
            crew and a crowd that keeps showing up.
          </p>
        </Reveal>

        {/* Right Tracklist Rows */}
        <ol className="m-0 min-w-0 flex-[999_1_600px] list-none p-0">
          {PILLARS.map((pillar, idx) => (
            <li key={pillar.title}>
              <Reveal delay={idx * 0.05}>
                <Link
                  href={pillar.href}
                  className="group flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-[#343B3F] py-6 transition-colors hover:border-[#F6C83B] sm:py-7 last:border-b"
                >
                  <span className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold uppercase leading-none text-[#FFF7EE] transition-colors group-hover:text-[#F6C83B]">
                    {pillar.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden min-w-[40px] flex-1 -translate-y-2 border-b-2 border-dotted border-[#343B3F] sm:block"
                  />
                  <span className="max-w-[32ch] font-sans text-sm text-[#A3A9AD] sm:text-base">
                    {pillar.subtitle}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-auto text-xl text-[#F6C83B] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 sm:ml-0"
                  >
                    ↗
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PILLARS } from "@/lib/site-config";

export function Pillars() {
  return (
    <section
      id="what-we-do"
      className="bg-[#15191A] py-20 text-[#FFF7EE] md:py-28"
    >
      <div className="editorial-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Sticky Intro */}
        <Reveal className="flex min-w-0 flex-col gap-4 lg:col-span-4">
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
        <ol className="m-0 min-w-0 list-none p-0 lg:col-span-8">
          {PILLARS.map((pillar, idx) => (
            <li key={pillar.title}>
              <Reveal delay={idx * 0.05}>
                <Link
                  href={pillar.href}
                  className="group -mx-2 flex flex-wrap items-baseline gap-x-4 gap-y-1.5 rounded-[4px] border-t border-[#343B3F] px-2 py-5 transition-colors hover:border-[#F6C83B] hover:bg-[#1C2124] sm:-mx-3 sm:gap-x-6 sm:px-3 sm:py-7 last:border-b"
                >
                  <span className="w-full font-display text-[clamp(2rem,4vw,3.5rem)] font-extrabold uppercase leading-none text-[#FFF7EE] transition-colors group-hover:text-[#F6C83B] sm:w-auto">
                    {pillar.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative hidden min-w-[40px] flex-1 -translate-y-2 border-b-2 border-dotted border-[#343B3F] sm:block"
                  >
                    <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#F6C83B] transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
                  </span>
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

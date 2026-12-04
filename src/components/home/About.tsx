import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

const LINER_SPECS = [
  { label: "Recorded in", value: "Chhatrapati Sambhajinagar, Maharashtra" },
  { label: "First pressing", value: "Diwali Jam Night, Nov 2026 (est. Oct 2026)" },
  { label: "Founded by", value: "Yash Ghodele" },
  { label: "Featuring", value: "Everyone who walked in with an instrument" },
];

export function About() {
  return (
    <>
      {/* Dual-Wave Transition into Side B */}
      <div aria-hidden="true" className="bg-[#15191A] leading-none">
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="block h-24 w-full sm:h-36 md:h-40"
        >
          <path
            d="M0 120 C 260 20, 520 40, 760 90 S 1200 150, 1440 40 L1440 160 L0 160 Z"
            fill="#635E94"
          />
          <path
            d="M0 150 C 300 70, 600 80, 860 120 S 1250 150, 1440 100 L1440 160 L0 160 Z"
            fill="#9C99C4"
          />
        </svg>
      </div>

      {/* Lavender Flip the Tape Billboard */}
      <section id="side-b" className="bg-[#9C99C4] text-[#15191A]">
        <div className="editorial-container flex flex-wrap items-end justify-between gap-x-12 gap-y-6 pt-8 pb-16 sm:pb-24">
          <h2 className="font-stencil text-[clamp(4.25rem,12vw,12.5rem)] font-black uppercase leading-[0.82]">
            Flip the
            <br />
            tape.
          </h2>
          <p className="max-w-[34ch] font-mono text-xs uppercase leading-[1.7] tracking-[0.1em] sm:text-[13px]">
            Side B — The people. Liner notes · Credits · Record with us
          </p>
        </div>
      </section>

      {/* Cream Paper Side B Liner Notes */}
      <section className="bg-[#F9E8D6] pt-20 pb-16 text-[#15191A] md:pt-28 md:pb-20">
        <div className="editorial-container flex flex-wrap gap-10 lg:gap-14">
          <Reveal className="flex min-w-0 flex-[1_1_400px] flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#5E564E]">
              Liner notes
            </p>
            <h2 className="font-display text-[clamp(2.85rem,6vw,5.5rem)] font-black uppercase leading-[0.9] text-[#15191A]">
              We&apos;re here for the music. We stay for the people.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="flex min-w-0 flex-[1_1_400px] flex-col gap-8">
            <p className="font-sans text-base leading-[1.65] text-[#2E2A26] sm:text-[19px]">
              Mixtape Club started with one question: what if a gig felt less
              like a show and more like a room full of friends finishing each
              other&apos;s songs? Launched in October 2026 with Diwali Jam Night
              as our first live pressing, every night since gets added to the
              tape.
            </p>

            <dl className="border-b border-[#15191A] text-sm sm:text-base">
              {LINER_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col gap-1 border-t border-[#15191A] py-3.5 sm:flex-row sm:gap-4"
                >
                  <dt className="shrink-0 font-mono text-xs uppercase tracking-[0.1em] text-[#5E564E] sm:w-40 sm:pt-0.5">
                    {spec.label}
                  </dt>
                  <dd className="font-semibold text-[#15191A]">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <Link
              href="/collective"
              className="w-fit font-mono text-xs uppercase tracking-[0.08em] text-[#15191A] transition-colors hover:text-[#635E94] sm:text-[13px]"
            >
              Read the full liner notes →
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const ETHOS_PILLS = [
  "ARTIST-FIRST FLOOR",
  "ZERO CLUB PRETENSE",
  "OPEN AUDIENCE JAMS",
];

export function About() {
  return (
    <section className="border-t border-[#2A2A27] bg-[#0B0B0A] py-16 md:py-28">
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
              03 / THE COLLECTIVE
            </p>
            <h2 className="mt-3 font-display text-4xl uppercase leading-[0.94] tracking-[-0.02em] text-[#F2EDE2] sm:text-5xl md:text-6xl">
              WE&apos;RE HERE FOR THE MUSIC.{" "}
              <span className="text-[#F15B36]">
                WE STAY FOR THE PEOPLE.
              </span>
            </h2>

            <p className="mt-6 font-sans text-lg font-medium leading-relaxed text-[#F2EDE2]">
              Not a band. Not just a gig. A shared listening room.
            </p>
            <p className="mt-4 font-sans text-base leading-relaxed text-[#9E998E]">
              Born in Chhatrapati Sambhajinagar in October 2026, MIXTAPE CLUB®
              gathers local vocalists, guitarists, tabla players, and everyday
              listeners onto one intimate, unpretentious floor—where setlists
              blend into open crowd jam sessions.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {ETHOS_PILLS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[2px] border border-[#2A2A27] bg-[#141413] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#D6EF69]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <Button
                href="/collective"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                READ OUR STORY
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          {/* Editorial Collage Frame */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[4px] border border-[#2A2A27] bg-[#141413]">
                <Image
                  src="/images/diwali-jam/jam-circle-wide.webp"
                  alt="Live acoustic guitar, tabla, bansuri flute, and audience circle at MIXTAPE CLUB® Diwali Jam Night"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/90 via-[#0B0B0A]/15 to-transparent"
                />
                <span className="absolute right-4 bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.08em] text-[#F2EDE2]/90 sm:bottom-3.5 sm:text-[11px]">
                  DIWALI JAM NIGHT // CHHATRAPATI SAMBHAJINAGAR
                </span>
              </div>

              {/* Inset BTS card */}
              <div className="mt-3 flex items-center gap-4 rounded-[4px] border border-[#2A2A27] bg-[#141413] p-3 sm:absolute sm:-bottom-6 sm:right-4 sm:mt-0 sm:max-w-[300px] sm:shadow-[0_18px_40px_rgba(0,0,0,0.65)]">
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-[2px] border border-[#2A2A27]">
                  <Image
                    src="/images/diwali-jam/rehearsal-bts.webp"
                    alt="Behind the scenes acoustic guitar rehearsal"
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#F15B36]">
                    BTS REHEARSAL
                  </p>
                  <p className="mt-0.5 font-sans text-xs leading-snug text-[#F2EDE2]/90">
                    Three guitars dialed in before doors opened on Nov 15.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

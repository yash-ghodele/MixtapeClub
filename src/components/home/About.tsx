import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { WaveformSnippet } from "@/components/ui/CassetteReel";
import { Reveal } from "@/components/ui/Reveal";

const ETHOS_PILLS = [
  "REAL VOICE",
  "REAL EMOTIONS",
  "UNFORGETTABLE LIGHTS",
];

export function About() {
  return (
    <section className="border-t border-[#2A2A27] bg-[#0B0B0A] py-16 md:py-28">
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
                03 / THE COLLECTIVE
              </p>
              <WaveformSnippet active={false} className="text-[#9B89D9]" />
            </div>

            <h2 className="mt-3 font-display text-4xl uppercase leading-[0.94] tracking-[-0.02em] text-[#FFF7EE] sm:text-5xl md:text-6xl">
              THE MUSIC. THE PEOPLE.{" "}
              <span className="text-[#9B89D9]">
                THE FEELING.
              </span>
            </h2>

            <p className="mt-6 font-sans text-lg font-medium leading-relaxed text-[#FFF7EE]">
              Not a band. Not just an event. A whole vibe.
            </p>
            <p className="mt-4 font-sans text-base leading-relaxed text-[#9E998E]">
              Launched in late October 2026 in Chhatrapati Sambhajinagar,
              MIXTAPE CLUB® brings together local musicians and music lovers on
              one warm floor—acoustic guitars, tabla, bansuri, harmonies, and
              crowd jam circles without commercial club pretense.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {ETHOS_PILLS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[2px] border border-[#9B89D9]/35 bg-[#141413] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#F2B728]"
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

          {/* Editorial Collage Frame pairing Diwali Jam Circle + Oct Launch Post */}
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
                <span className="absolute right-4 bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.08em] text-[#FFF7EE]/90 sm:bottom-3.5 sm:text-[11px]">
                  DIWALI JAM NIGHT · CHHATRAPATI SAMBHAJINAGAR
                </span>
              </div>

              {/* Inset Oct Launch Teaser Post */}
              <div className="mt-3 flex items-center gap-4 rounded-[4px] border border-[#2A2A27] bg-[#141413] p-3 sm:absolute sm:-bottom-6 sm:right-4 sm:mt-0 sm:max-w-[310px] sm:shadow-[0_18px_40px_rgba(0,0,0,0.7)]">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-[2px] border border-[#2A2A27]">
                  <Image
                    src="/images/first-post.webp"
                    alt="MIXTAPE CLUB® October 2026 launch poster"
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#F15B36]">
                    OCT 2026 LAUNCH TEASER
                  </p>
                  <p className="mt-0.5 font-sans text-xs leading-snug text-[#FFF7EE]/90">
                    &ldquo;Real Voice. Real Emotions. Unforgettable Lights.&rdquo;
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

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function About() {
  return (
    <section className="border-t border-[#292929] bg-[#111111] py-14 md:py-32">
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
              03 / THE COLLECTIVE
            </p>
            <h2 className="mt-3 font-display text-3xl uppercase leading-[0.95] tracking-[-0.02em] text-[#F1EEE7] sm:text-5xl md:text-6xl">
              WE&apos;RE HERE FOR THE MUSIC.{" "}
              <span className="text-[#F15B36]">
                WE STAY FOR THE PEOPLE.
              </span>
            </h2>

            <p className="mt-6 font-sans text-base leading-relaxed text-[#F1EEE7]/85 sm:text-lg">
              Not a band. Not just an event. A whole vibe.
            </p>
            <p className="mt-4 font-sans text-base leading-relaxed text-[#8C8982]">
              Launched in Chhatrapati Sambhajinagar in October 2026, MIXTAPE
              CLUB® is an artist-first community built around live music nights,
              open mics, acoustic sets, and interactive jam sessions. We create
              rooms where local musicians and audiences share the same warm,
              unpretentious floor—play it, sing it, feel it.
            </p>

            <div className="mt-8">
              <Button href="/collective" variant="secondary" className="w-full sm:w-auto">
                GET TO KNOW US
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#292929] bg-[#171717]">
              <Image
                src="/images/diwali-jam/jam-circle-wide.webp"
                alt="Live acoustic guitar, tabla, bansuri flute, and audience circle at MIXTAPE CLUB® Diwali Jam Night"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/15 to-transparent"
              />
              <span className="absolute right-4 bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.08em] text-[#F1EEE7]/90 sm:bottom-3.5 sm:text-[11px]">
                DIWALI JAM NIGHT // CHHATRAPATI SAMBHAJINAGAR
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

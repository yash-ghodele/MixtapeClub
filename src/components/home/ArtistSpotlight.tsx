import { ArrowUpRight, Mic2 } from "lucide-react";
import Link from "next/link";
import { ArtistCard } from "@/components/artists/ArtistCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { ArtistDoc } from "@/types/artist";

export function ArtistSpotlight({ artists }: { artists: ArtistDoc[] }) {
  const featured = artists.filter((a) => a.isFeaturedSpotlight).slice(0, 3);
  if (featured.length === 0) return null;

  return (
    <section className="border-t border-[#2A2A27] bg-[#141413] py-16 md:py-28">
      <div className="editorial-container">
        <Reveal className="mb-10 flex flex-col gap-5 border-b border-[#2A2A27] pb-8 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
              04 / THE PEOPLE
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-[-0.025em] text-[#F2EDE2] sm:text-4xl md:text-5xl">
              EVERY GREAT SONG HAS A STORY.
            </h2>
          </div>

          <Link
            href="/artists"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#F2EDE2] transition-colors hover:text-[#F15B36]"
          >
            <span>MEET THE ROSTER</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((artist, idx) => (
            <Reveal key={artist.id} delay={idx * 0.06}>
              <ArtistCard artist={artist} />
            </Reveal>
          ))}
        </div>

        {/* Performer CTA Strip */}
        <Reveal delay={0.12} className="mt-8">
          <div className="flex flex-col items-start justify-between gap-4 rounded-[4px] border border-[#2A2A27] bg-[#0B0B0A] p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="flex items-start gap-3.5 sm:items-center">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-[#F15B36]/40 bg-[#F15B36]/12 text-[#F15B36]">
                <Mic2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-base font-bold uppercase text-[#F2EDE2] sm:text-lg">
                  STEP UP TO THE NEXT OPEN MIC
                </p>
                <p className="mt-0.5 font-sans text-xs text-[#9E998E] sm:text-sm">
                  Vocalists, acoustic players, poets &amp; bedroom producers—share
                  your demo with our curatorial team.
                </p>
              </div>
            </div>
            <Button
              href="/get-involved?tab=artist"
              variant="outline-accent"
              size="md"
              className="w-full shrink-0 sm:w-auto"
            >
              SUBMIT DEMO
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

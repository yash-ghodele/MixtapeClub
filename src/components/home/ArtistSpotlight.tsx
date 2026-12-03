import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ArtistCard } from "@/components/artists/ArtistCard";
import type { ArtistDoc } from "@/types/artist";

export function ArtistSpotlight({ artists }: { artists: ArtistDoc[] }) {
  const featured = artists.filter((a) => a.isFeaturedSpotlight).slice(0, 3);
  if (featured.length === 0) return null;

  return (
    <section className="border-t border-[#292929] bg-[#171717] py-20 md:py-32">
      <div className="editorial-container">
        <div className="mb-12 flex flex-col gap-5 border-b border-[#292929] pb-8 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
              04 / THE PEOPLE
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-[-0.02em] text-[#F1EEE7] sm:text-4xl md:text-5xl">
              EVERY GREAT SONG HAS A STORY.
            </h2>
          </div>

          <Link
            href="/artists"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#F1EEE7] transition-colors hover:text-[#F15B36]"
          >
            <span>MEET THE ARTISTS</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </div>
    </section>
  );
}

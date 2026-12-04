import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ArtistDoc } from "@/types/artist";

export function ArtistCard({ artist }: { artist: ArtistDoc }) {
  return (
    <Link
      href={`/artists/${artist.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-[#343B3F] bg-[#272D30] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F6C83B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C83B]"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#635E94] sm:aspect-[4/5]">
        <Image
          src={artist.portraitUrl}
          alt={artist.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15191A]/85 via-transparent to-transparent"
        />
        {/* Guardrail: show official member badge ONLY when artist.isOfficialMember === true */}
        {artist.isOfficialMember && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-[2px] bg-[#15191A] px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#F6C83B]">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full border-2 border-[#F6C83B]"
            />
            COLLECTIVE
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#9C99C4]">
            {artist.genres.join(" · ")}
          </p>
          <h3 className="mt-2 font-display text-3xl font-extrabold uppercase leading-none text-[#FFF7EE] transition-colors group-hover:text-[#F6C83B]">
            {artist.name}
          </h3>
          <p className="mt-2.5 line-clamp-2 font-sans text-sm leading-relaxed text-[#D9D3CA]">
            {artist.shortBio}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#343B3F] pt-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
          <span>{artist.city}</span>
          <span className="inline-flex items-center gap-1 text-[#F6C83B]">
            LINER NOTES
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

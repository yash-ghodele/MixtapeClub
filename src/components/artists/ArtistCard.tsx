import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ArtistDoc } from "@/types/artist";

export function ArtistCard({ artist }: { artist: ArtistDoc }) {
  return (
    <Link
      href={`/artists/${artist.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-[#2A2A27] bg-[#0B0B0A] transition-all duration-300 hover:border-[#F15B36]/60 hover:bg-[#141413] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15B36]"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#141413] sm:aspect-[4/5]">
        <Image
          src={artist.portraitUrl}
          alt={artist.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-transparent to-transparent"
        />
        {/* Guardrail: show official member badge ONLY when artist.isOfficialMember === true */}
        {artist.isOfficialMember && (
          <span className="absolute top-3 left-3 rounded-[2px] bg-[#D6EF69] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#0B0B0A]">
            COLLECTIVE MEMBER
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap gap-1.5">
            {artist.genres.map((genre) => (
              <span
                key={genre}
                className="rounded-[2px] border border-[#2A2A27] bg-[#141413] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#F15B36]"
              >
                {genre}
              </span>
            ))}
          </div>
          <h3 className="mt-3 font-heading text-xl font-bold uppercase tracking-[-0.02em] text-[#F2EDE2] transition-colors group-hover:text-[#F15B36]">
            {artist.name}
          </h3>
          <p className="mt-2 line-clamp-2 font-sans text-sm leading-relaxed text-[#9E998E]">
            {artist.shortBio}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#2A2A27] pt-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#9E998E] group-hover:text-[#F15B36]">
          <span>{artist.city}</span>
          <span className="inline-flex items-center gap-1 text-[#F2EDE2] group-hover:text-[#F15B36]">
            PROFILE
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

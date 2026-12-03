import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ArtistDoc } from "@/types/artist";

export function ArtistCard({ artist }: { artist: ArtistDoc }) {
  return (
    <Link
      href={`/artists/${artist.slug}`}
      className="group flex flex-col overflow-hidden rounded-[4px] border border-[#292929] bg-[#171717] transition-colors duration-200 hover:border-[#3D3D3D] hover:bg-[#1E1E1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15B36]"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#111111] sm:aspect-[4/5]">
        <Image
          src={artist.portraitUrl}
          alt={artist.name}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent"
        />
        {/* Guardrail: show official member badge ONLY when artist.isOfficialMember === true */}
        {artist.isOfficialMember && (
          <span className="absolute top-3 left-3 rounded-[2px] bg-[#D6EF69] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#111111]">
            COLLECTIVE MEMBER
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F15B36]">
            {artist.genres.join(" · ")}
          </p>
          <h3 className="mt-2 font-heading text-xl font-bold uppercase tracking-[-0.02em] text-[#F1EEE7]">
            {artist.name}
          </h3>
          <p className="mt-2 line-clamp-2 font-sans text-sm leading-relaxed text-[#8C8982]">
            {artist.shortBio}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#292929] pt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#F1EEE7]/80 group-hover:text-[#F15B36]">
          <span>{artist.city}</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}

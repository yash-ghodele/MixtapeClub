import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { ArtistDoc } from "@/types/artist";

export function ArtistSpotlight({ artists }: { artists: ArtistDoc[] }) {
  const featured = artists.filter((a) => a.isFeaturedSpotlight).slice(0, 3);
  if (featured.length === 0) return null;

  return (
    <section
      id="credits"
      className="bg-[#F9E8D6] pt-8 pb-20 text-[#15191A] md:pt-12 md:pb-28"
    >
      <div className="editorial-container flex flex-col gap-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#5E564E]">
              Credits
            </p>
            <h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] font-black uppercase leading-[0.9] text-[#15191A]">
              On this tape
            </h2>
          </div>

          <Link
            href="/artists"
            className="font-mono text-xs uppercase tracking-[0.08em] text-[#15191A] transition-colors hover:text-[#635E94] sm:text-[13px]"
          >
            Meet all artists →
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((artist, idx) => (
            <Reveal key={artist.id} delay={idx * 0.06}>
              <Link
                href={`/artists/${artist.slug}`}
                className="group flex flex-col gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15191A]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] border border-[#15191A]/20 bg-[#635E94]">
                  <Image
                    src={artist.portraitUrl}
                    alt={artist.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {artist.isOfficialMember && (
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-[2px] bg-[#15191A] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#F6C83B]">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full border-2 border-[#F6C83B]"
                      />
                      COLLECTIVE
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-3xl font-extrabold uppercase leading-none text-[#15191A] transition-colors group-hover:text-[#635E94]">
                    {artist.name}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#5E564E]">
                    {artist.genres.join(" · ")} · {artist.city}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

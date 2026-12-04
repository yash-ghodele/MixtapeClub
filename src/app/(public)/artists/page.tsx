import { ArtistsFilterGrid } from "@/components/artists/ArtistsFilterGrid";
import { Button } from "@/components/ui/Button";
import { getPublishedArtists } from "@/lib/firebase/firestore-public";

export const metadata = {
  title: "Artists",
  description:
    "Featured singers, acoustic musicians, bands, and emerging performers in the MIXTAPE CLUB® community.",
};

export default async function ArtistsPage() {
  const artists = await getPublishedArtists();

  return (
    <section className="bg-[#15191A] py-14 text-[#FFF7EE] md:py-24">
      <div className="editorial-container">
        <div className="mb-12 flex flex-col gap-6 border-b border-[#343B3F] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#9C99C4]">
              Side B · Credits
            </p>
            <h1 className="mt-3 font-display text-[clamp(3rem,7vw,5.5rem)] font-black uppercase leading-[0.88] text-[#FFF7EE]">
              On this tape.
            </h1>
            <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[#D9D3CA] sm:text-lg">
              Meet the local musicians, vocalists, and independent performers who
              shape our live nights and jam circles.
            </p>
          </div>

          <Button href="/get-involved?tab=artist" className="w-full sm:w-auto">
            Apply to perform ↗
          </Button>
        </div>

        <ArtistsFilterGrid artists={artists} />
      </div>
    </section>
  );
}

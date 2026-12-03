import { ArrowUpRight } from "lucide-react";
import { ArtistCard } from "@/components/artists/ArtistCard";
import { Button } from "@/components/ui/Button";
import { getPublishedArtists } from "@/lib/firebase/firestore-public";

export const revalidate = 300;
export const metadata = {
  title: "Artists",
  description:
    "Featured singers, acoustic musicians, bands, and emerging performers in the MIXTAPE CLUB® community.",
};

export default async function ArtistsPage() {
  const artists = await getPublishedArtists();

  return (
    <section className="py-12 md:py-24">
      <div className="editorial-container">
        <div className="mb-12 flex flex-col gap-6 border-b border-[#292929] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
              04 / THE PEOPLE
            </p>
            <h1 className="mt-3 font-display text-4xl uppercase leading-[0.95] tracking-[-0.02em] text-[#F1EEE7] sm:text-6xl md:text-7xl">
              ARTISTS.
            </h1>
            <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[#8C8982] sm:text-lg">
              Meet the local musicians, vocalists, and independent performers who
              shape our live nights and jam circles.
            </p>
          </div>

          <Button href="/get-involved?tab=artist" className="w-full sm:w-auto">
            APPLY TO PERFORM
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {artists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </div>
    </section>
  );
}

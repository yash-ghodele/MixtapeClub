import { CultureFilterGallery } from "@/components/culture/CultureFilterGallery";
import { getPublishedGallery } from "@/lib/firebase/firestore-public";

export const metadata = {
  title: "Culture & Mixtape Archive",
  description:
    "Live event photography, backstage frames, crowd moments, and portraits from MIXTAPE CLUB®.",
};

export default async function CulturePage() {
  const items = await getPublishedGallery(false);

  return (
    <section className="bg-[#15191A] py-14 text-[#FFF7EE] md:py-24">
      <div className="editorial-container">
        <div className="mb-12 border-b border-[#343B3F] pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#9C99C4]">
            The moments · Rewind the tape
          </p>
          <h1 className="mt-3 font-display text-[clamp(3rem,7vw,5.5rem)] font-black uppercase leading-[0.88] text-[#FFF7EE]">
            The Mixtape Archive.
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[#D9D3CA] sm:text-lg">
            Rights-cleared frames from live rooms, acoustic jam circles,
            backstage soundchecks, and the crowd that makes it happen.
          </p>
        </div>

        <CultureFilterGallery items={items} />
      </div>
    </section>
  );
}

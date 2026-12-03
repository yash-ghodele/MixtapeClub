import { CultureFilterGallery } from "@/components/culture/CultureFilterGallery";
import { getPublishedGallery } from "@/lib/firebase/firestore-public";

export const revalidate = 300;
export const metadata = {
  title: "Culture & Mixtape Archive",
  description:
    "Live event photography, backstage frames, crowd moments, and portraits from MIXTAPE CLUB®.",
};

export default async function CulturePage() {
  const items = await getPublishedGallery(false);

  return (
    <section className="py-16 md:py-24">
      <div className="editorial-container">
        <div className="mb-12 border-b border-[#292929] pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
            05 / THE MOMENTS
          </p>
          <h1 className="mt-3 font-display text-5xl uppercase leading-[0.95] tracking-[-0.02em] text-[#F1EEE7] sm:text-6xl md:text-7xl">
            THE MIXTAPE ARCHIVE.
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[#8C8982] sm:text-lg">
            Rights-cleared frames from live rooms, acoustic jam circles,
            backstage soundchecks, and the crowd that makes it happen.
          </p>
        </div>

        <CultureFilterGallery items={items} />
      </div>
    </section>
  );
}

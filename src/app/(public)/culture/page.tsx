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
    <section className="py-12 md:py-24">
      <div className="editorial-container">
        <div className="mb-12 border-b border-[#2A2A27] pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
            05 / THE MOMENTS · CONTACT SHEET
          </p>
          <h1 className="mt-3 font-display text-4xl uppercase leading-[0.94] tracking-[-0.025em] text-[#F2EDE2] sm:text-6xl md:text-7xl">
            THE MIXTAPE ARCHIVE.
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[#9E998E] sm:text-lg">
            Rights-cleared frames from live rooms, acoustic jam circles,
            backstage soundchecks, and the crowd that makes it happen.
          </p>
        </div>

        <CultureFilterGallery items={items} />
      </div>
    </section>
  );
}

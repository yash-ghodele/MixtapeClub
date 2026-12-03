import { ExperiencesFilterGrid } from "@/components/experiences/ExperiencesFilterGrid";
import { getPublishedEvents } from "@/lib/firebase/firestore-public";

export const revalidate = 300;
export const metadata = {
  title: "Experiences",
  description:
    "Upcoming live music nights, open mics, acoustic sets, jam sessions, and past event recaps from MIXTAPE CLUB®.",
};

export default async function ExperiencesPage() {
  const events = await getPublishedEvents();

  return (
    <section className="py-16 md:py-24">
      <div className="editorial-container">
        <div className="mb-12 border-b border-[#292929] pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
            02 / THE EXPERIENCE
          </p>
          <h1 className="mt-3 font-display text-5xl uppercase leading-[0.95] tracking-[-0.02em] text-[#F1EEE7] sm:text-6xl md:text-7xl">
            EXPERIENCES.
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[#8C8982] sm:text-lg">
            Live music nights, open mics, acoustic sets, and interactive jam
            sessions in Chhatrapati Sambhajinagar—find your room and show up.
          </p>
        </div>

        <ExperiencesFilterGrid events={events} />
      </div>
    </section>
  );
}

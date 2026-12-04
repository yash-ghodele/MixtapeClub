import { ExperiencesFilterGrid } from "@/components/experiences/ExperiencesFilterGrid";
import { Button } from "@/components/ui/Button";
import { getPublishedEvents } from "@/lib/firebase/firestore-public";

export const metadata = {
  title: "Experiences",
  description:
    "Upcoming live music nights, open mics, acoustic sets, jam sessions, and past event recaps from MIXTAPE CLUB®.",
};

export default async function ExperiencesPage() {
  const events = await getPublishedEvents();

  return (
    <section className="bg-[#15191A] py-14 text-[#FFF7EE] md:py-24">
      <div className="editorial-container">
        <div className="mb-12 flex flex-col gap-6 border-b border-[#343B3F] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#9C99C4]">
              Now playing + Rewind archive
            </p>
            <h1 className="mt-3 font-display text-[clamp(3rem,7vw,5.5rem)] font-black uppercase leading-[0.88] text-[#FFF7EE]">
              Experiences.
            </h1>
            <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[#D9D3CA] sm:text-lg">
              Live music nights, open mics, acoustic sets, and interactive jam
              sessions in Chhatrapati Sambhajinagar—find your room and show up.
            </p>
          </div>

          <Button
            href="/get-involved?tab=artist"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            Pitch a live set ↗
          </Button>
        </div>

        <ExperiencesFilterGrid events={events} />
      </div>
    </section>
  );
}

import { ArrowUpRight } from "lucide-react";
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
    <section className="py-12 md:py-24">
      <div className="editorial-container">
        <div className="mb-12 flex flex-col gap-6 border-b border-[#2A2A27] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
              02 / THE EXPERIENCE
            </p>
            <h1 className="mt-3 font-display text-4xl uppercase leading-[0.94] tracking-[-0.025em] text-[#F2EDE2] sm:text-6xl md:text-7xl">
              EXPERIENCES.
            </h1>
            <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[#9E998E] sm:text-lg">
              Live music nights, open mics, acoustic sets, and interactive jam
              sessions in Chhatrapati Sambhajinagar—find your room and show up.
            </p>
          </div>

          <Button
            href="/get-involved?tab=artist"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            PITCH A LIVE SET
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <ExperiencesFilterGrid events={events} />
      </div>
    </section>
  );
}

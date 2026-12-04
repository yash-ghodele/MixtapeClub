import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { PILLARS } from "@/lib/site-config";

export const metadata = {
  title: "The Collective",
  description:
    "Launched in October 2026 in Chhatrapati Sambhajinagar, MIXTAPE CLUB is a community built around music. Play it. Sing it. Feel it.",
};

const MILESTONES = [
  {
    date: "LATE OCT 2026",
    title: "TAPE ROLLS — LAUNCH",
    body: "Introduced the MIXTAPE CLUB identity on Instagram (@mixtapeclub.live) — Real Voice, Real Emotions, Unforgettable Lights.",
  },
  {
    date: "15 NOV 2026",
    title: "DIWALI JAMMING NIGHT",
    body: "Hosted our first pressing at Tanwani's Kids Fun Zone — acoustic guitars, tabla, bansuri flute, rehearsed sets, and audience jam circles.",
  },
  {
    date: "ONWARDS",
    title: "GROWING THE ROOM",
    body: "Curating recurring acoustic sessions, open mics, venue takeovers, and spotlights for independent regional musicians.",
  },
];

export default function CollectivePage() {
  return (
    <div className="bg-[#15191A] text-[#FFF7EE]">
      <section className="py-14 md:py-24">
        <div className="editorial-container space-y-20">
          {/* Hero Split */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#9C99C4]">
                Side B · Liner notes
              </p>
              <h1 className="mt-3 font-display text-[clamp(3rem,7vw,5.5rem)] font-black uppercase leading-[0.88] text-[#FFF7EE]">
                Not just a show.{" "}
                <span className="text-[#F6C83B]">A whole culture.</span>
              </h1>
              <p className="mt-6 font-sans text-base leading-relaxed text-[#D9D3CA] sm:text-lg">
                Launched in late October 2026 in Chhatrapati Sambhajinagar,
                Maharashtra, MIXTAPE CLUB started with one question: what if a
                gig felt less like a show and more like a room full of friends
                finishing each other&apos;s songs?
              </p>
              <p className="mt-4 font-sans text-base leading-relaxed text-[#A3A9AD]">
                Founded by <span className="text-[#FFF7EE]">Yash Ghodele</span>,
                our sessions blend acoustic performances, indie covers, and
                originals with open crowd jam slots—guided by{" "}
                <span className="text-[#F6C83B]">Play it. Sing it. Feel it.</span>
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  href="/get-involved?tab=artist"
                  className="w-full sm:w-auto"
                >
                  Perform with us ↗
                </Button>
                <Button
                  href="/get-involved?tab=partner"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  Partner on an event
                </Button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] border border-[#343B3F] bg-[#272D30]">
                <Image
                  src="/images/diwali-jam/full-house-finale.webp"
                  alt="MIXTAPE CLUB artists, crew, and crowd packed together at Diwali Jamming Night"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-[#343B3F] bg-[#272D30]">
                  <Image
                    src="/images/diwali-jam/rooftop-rehearsal-circle.webp"
                    alt="Rooftop rehearsal circle with acoustic guitars, tabla, and cajon"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-[#343B3F] bg-[#272D30]">
                  <Image
                    src="/images/diwali-jam/stage-ensemble-wide.webp"
                    alt="Bansuri, tabla, and acoustic guitarists performing live under fairy lights"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Milestones */}
          <div className="border-t border-[#343B3F] pt-14">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#9C99C4]">
              Timeline
            </p>
            <h2 className="mt-2 mb-10 font-display text-4xl font-black uppercase text-[#FFF7EE] sm:text-5xl">
              Pressings so far
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {MILESTONES.map((item) => (
                <div
                  key={item.date}
                  className="rounded-[8px] border border-[#343B3F] bg-[#272D30] p-6"
                >
                  <div className="border-b border-[#343B3F] pb-3 font-mono text-[11px] uppercase tracking-[0.1em]">
                    <span className="text-[#F6C83B]">{item.date}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold uppercase text-[#FFF7EE]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-[#D9D3CA]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cream Paper Pillars Sheet */}
      <section className="bg-[#F9E8D6] py-16 text-[#15191A] md:py-24">
        <div className="editorial-container">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#5E564E]">
            Four tracks, one tape
          </p>
          <h2 className="mt-2 mb-10 font-display text-4xl font-black uppercase text-[#15191A] sm:text-5xl">
            How we build the room
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {PILLARS.map((p) => (
              <div
                key={p.index}
                className="rounded-[8px] border-2 border-[#15191A] bg-[#FFF7EE] p-6 sm:p-8"
              >
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#635E94]">
                  {p.subtitle}
                </span>
                <h3 className="mt-2 font-display text-3xl font-extrabold uppercase text-[#15191A]">
                  {p.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#2E2A26] sm:text-base">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

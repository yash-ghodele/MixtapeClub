import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { WaveformSnippet } from "@/components/ui/CassetteReel";
import { PILLARS } from "@/lib/site-config";

export const metadata = {
  title: "The Collective",
  description:
    "Launched in October 2026 in Chhatrapati Sambhajinagar, MIXTAPE CLUB® is a community built around music. Play it. Sing it. Feel it.",
};

const MILESTONES = [
  {
    date: "LATE OCT 2026",
    title: "TAPE ROLLS — LAUNCH",
    body: "Introduced the MIXTAPE CLUB® identity on Instagram (@mixtapeclub.live) with a simple goal: build a real music-lovers circle in Chhatrapati Sambhajinagar.",
  },
  {
    date: "15 NOV 2026",
    title: "DIWALI JAMMING NIGHT",
    body: "Hosted our inaugural acoustic & open-mic jam at Tanwani's Kids Fun Zone — guitars, tabla, bansuri flute, rehearsed sets, and shared audience choruses.",
  },
  {
    date: "ONWARDS",
    title: "GROWING THE ROOM",
    body: "Curating recurring unplugged nights, open mics, creative sound & venue collaborations, and spotlights for independent regional musicians.",
  },
];

export default function CollectivePage() {
  return (
    <section className="py-12 md:py-24">
      <div className="editorial-container space-y-20">
        {/* Hero Split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
              03 / THE COLLECTIVE
            </p>
            <h1 className="mt-3 font-display text-4xl uppercase leading-[0.94] tracking-[-0.025em] text-[#F2EDE2] sm:text-6xl md:text-7xl">
              NOT JUST A SHOW.{" "}
              <span className="text-[#F15B36]">A WHOLE CULTURE.</span>
            </h1>
            <p className="mt-6 font-sans text-base leading-relaxed text-[#F2EDE2]/90 sm:text-lg">
              Launched in late October 2026 in Chhatrapati Sambhajinagar,
              Maharashtra, MIXTAPE CLUB® started with a simple belief: local
              musicians and audiences deserve spaces built around shared sound
              rather than loud commercial club nights.
            </p>
            <p className="mt-4 font-sans text-base leading-relaxed text-[#9E998E]">
              Founded by <span className="text-[#F2EDE2]">Yash Ghodele</span>,
              our sessions blend acoustic performances, indie covers, and
              originals with open audience jam slots—guided by one mantra:{" "}
              <span className="text-[#F2EDE2]">Play it. Sing it. Feel it.</span>
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/get-involved?tab=artist" className="w-full sm:w-auto">
                PERFORM WITH US
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href="/get-involved?tab=partner"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                PARTNER ON AN EVENT
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-[#2A2A27] bg-[#141413]">
              <Image
                src="/images/diwali-jam/rehearsal-bts.webp"
                alt="MIXTAPE CLUB® musicians rehearsing acoustic sets before Diwali Jam Night"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Collective Timeline */}
        <div className="border-t border-[#2A2A27] pt-14">
          <div className="flex items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
              TIMELINE
            </p>
            <WaveformSnippet active={false} className="text-[#9B89D9]" />
          </div>
          <h2 className="mt-2 mb-10 font-heading text-3xl font-bold uppercase text-[#F2EDE2] sm:text-4xl">
            CHAPTERS SO FAR
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {MILESTONES.map((item) => (
              <div
                key={item.date}
                className="rounded-[4px] border border-[#2A2A27] bg-[#141413] p-6"
              >
                <div className="border-b border-[#2A2A27] pb-3 font-mono text-[11px] uppercase tracking-[0.1em]">
                  <span className="text-[#F2B728]">{item.date}</span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold uppercase text-[#F2EDE2]">
                  {item.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#9E998E]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Pillars Overview */}
        <div className="border-t border-[#2A2A27] pt-14">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
            OUR FOUR PILLARS
          </p>
          <h2 className="mt-2 mb-10 font-heading text-3xl font-bold uppercase text-[#F2EDE2] sm:text-4xl">
            HOW WE BUILD THE ROOM
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {PILLARS.map((p) => (
              <div
                key={p.index}
                className="rounded-[4px] border border-[#2A2A27] bg-[#141413] p-6 sm:p-8"
              >
                <span className="font-mono text-xs text-[#F15B36]">
                  {p.subtitle}
                </span>
                <h3 className="mt-3 font-heading text-2xl font-bold uppercase text-[#F2EDE2]">
                  {p.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#9E998E] sm:text-base">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

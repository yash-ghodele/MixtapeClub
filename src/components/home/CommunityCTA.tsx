import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { MixtapeCassetteArtwork } from "@/components/ui/CassetteReel";
import { Reveal } from "@/components/ui/Reveal";

const pathways = [
  { label: "Join as an artist", href: "/get-involved?tab=artist" },
  { label: "Stay in the mix", href: "/get-involved?tab=updates" },
  { label: "Partner with us", href: "/get-involved?tab=partner" },
  { label: "Venue collabs", href: "/get-involved?tab=partner" },
  { label: "Book for an event", href: "/get-involved?tab=contact" },
];

export function CommunityCTA() {
  return (
    <section className="border-t border-[#2A2A27] bg-[#141413] py-16 md:py-28">
      <div className="editorial-container">
        <Reveal>
          <div className="grid-hairline relative overflow-hidden rounded-[4px] border border-[#2A2A27] bg-[#0B0B0A] p-6 sm:p-12 md:p-16">
            {/* Top cassette accent bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#9B89D9] via-[#F2B728] to-[#F15B36]"
            />

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9B89D9]">
                  06 / THE COMMUNITY
                </p>
                <h2 className="mt-4 max-w-4xl font-display text-3xl uppercase leading-[0.93] tracking-[-0.025em] text-[#FFF7EE] sm:text-6xl md:text-7xl">
                  THE CLUB IS ALWAYS OPEN.{" "}
                  <span className="text-[#F15B36]">BRING YOUR SOUND.</span>
                </h2>
                <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-[#9E998E] sm:text-lg">
                  Whether you&apos;re an independent performer, an acoustic
                  regular, a venue host, or a listener chasing real rooms—jam,
                  sing, play, and connect.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    href="/get-involved"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    BECOME PART OF THE CLUB
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    href="/experiences"
                    variant="secondary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    BROWSE SESSIONS
                  </Button>
                </div>
              </div>

              <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
                <div className="w-full max-w-[260px] rounded-[4px] border border-[#2A2A27] bg-[#141413]/85 p-4 text-center">
                  <MixtapeCassetteArtwork spinning className="w-full h-auto" />
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F2B728]">
                    SEE YOU THERE · @MIXTAPECLUB.LIVE
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-3 border-t border-[#2A2A27] pt-8 sm:grid-cols-2 lg:grid-cols-5">
              {pathways.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex items-center justify-between rounded-[2px] border border-[#2A2A27] bg-[#141413] px-4 py-3.5 transition-all duration-200 hover:border-[#9B89D9] hover:bg-[#1C1C1A]"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.06em] text-[#FFF7EE] group-hover:text-[#F2B728]">
                    {item.label}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#706C64] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2B728]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

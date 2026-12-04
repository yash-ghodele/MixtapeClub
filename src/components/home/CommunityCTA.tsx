import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const pathways = [
  { idx: "01", label: "Join as an artist", href: "/get-involved?tab=artist" },
  { idx: "02", label: "Stay in the mix", href: "/get-involved?tab=updates" },
  { idx: "03", label: "Partner with us", href: "/get-involved?tab=partner" },
  { idx: "04", label: "Venue collabs", href: "/get-involved?tab=partner" },
  { idx: "05", label: "Book for an event", href: "/get-involved?tab=contact" },
];

export function CommunityCTA() {
  return (
    <section className="border-t border-[#2A2A27] bg-[#141413] py-16 md:py-28">
      <div className="editorial-container">
        <Reveal>
          <div className="grid-hairline relative overflow-hidden rounded-[4px] border border-[#2A2A27] bg-[#0B0B0A] p-6 sm:p-12 md:p-16">
            {/* Top vermilion stripe */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#F15B36] via-[#D6EF69] to-[#F15B36]"
            />

            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
              06 / THE COMMUNITY
            </p>
            <h2 className="mt-4 max-w-4xl font-display text-3xl uppercase leading-[0.93] tracking-[-0.025em] text-[#F2EDE2] sm:text-6xl md:text-7xl">
              THE CLUB IS ALWAYS OPEN.{" "}
              <span className="text-[#F15B36]">FIND YOUR SOUND.</span>
            </h2>
            <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-[#9E998E] sm:text-lg">
              Whether you&apos;re an independent performer, an acoustic regular,
              a courtyard venue, or a music lover chasing real connection—pull up
              a chair in the circle.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/get-involved" size="lg" className="w-full sm:w-auto">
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

            <div className="mt-12 grid grid-cols-1 gap-3 border-t border-[#2A2A27] pt-8 sm:grid-cols-2 lg:grid-cols-5">
              {pathways.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex items-center justify-between rounded-[2px] border border-[#2A2A27] bg-[#141413] px-4 py-3.5 transition-all duration-200 hover:border-[#F15B36] hover:bg-[#1C1C1A]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[10px] text-[#F15B36]">
                      {item.idx}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.06em] text-[#F2EDE2] group-hover:text-[#F15B36]">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#706C64] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F15B36]"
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

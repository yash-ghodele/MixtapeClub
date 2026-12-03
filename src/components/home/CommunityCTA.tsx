import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const pathways = [
  { label: "Join as an artist", href: "/get-involved?tab=artist" },
  { label: "Stay in the mix", href: "/get-involved?tab=updates" },
  { label: "Partner with us", href: "/get-involved?tab=partner" },
  { label: "Collaborate with us", href: "/get-involved?tab=partner" },
  { label: "Book us for an event", href: "/get-involved?tab=contact" },
];

export function CommunityCTA() {
  return (
    <section className="border-t border-[#292929] bg-[#171717] py-14 md:py-32">
      <div className="editorial-container">
        <div className="rounded-[4px] border border-[#292929] bg-[#111111] p-6 sm:p-12 md:p-16">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
            06 / THE COMMUNITY
          </p>
          <h2 className="mt-4 max-w-4xl font-display text-3xl uppercase leading-[0.94] tracking-[-0.02em] text-[#F1EEE7] sm:text-6xl md:text-7xl">
            THE CLUB IS ALWAYS OPEN.{" "}
            <span className="text-[#F15B36]">FIND YOUR SOUND.</span>
          </h2>
          <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-[#8C8982] sm:text-lg">
            Whether you&apos;re an emerging artist, a music lover looking for your
            next favourite room, a venue, or a creative collaborator—there&apos;s
            a place for you here.
          </p>

          <div className="mt-8">
            <Button href="/get-involved" size="lg" className="w-full sm:w-auto">
              BECOME PART OF THE CLUB
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-3 border-t border-[#292929] pt-8 sm:grid-cols-2 lg:grid-cols-5">
            {pathways.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex items-center justify-between rounded-[2px] border border-[#292929] bg-[#171717] px-4 py-3 font-mono text-xs uppercase tracking-[0.06em] text-[#F1EEE7] transition-colors hover:border-[#F15B36] hover:text-[#F15B36]"
              >
                <span>{item.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#777777] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F15B36]"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

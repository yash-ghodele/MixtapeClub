import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PILLARS } from "@/lib/site-config";

export function Pillars() {
  return (
    <section
      id="what-we-do"
      className="border-b border-[#2A2A27] bg-[#0B0B0A] py-16 md:py-28"
    >
      <div className="editorial-container">
        <Reveal className="mb-10 flex flex-col gap-5 border-b border-[#2A2A27] pb-8 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
              01 / WHAT WE DO
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-[-0.025em] text-[#F2EDE2] sm:text-4xl md:text-5xl">
              FOUR TRACKS. ONE CULTURE.
              <span className="mt-1 block text-[#9E998E]">
                MORE THAN A GIG.
              </span>
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed text-[#9E998E] sm:text-base">
            An independent music collective where intimate live rooms, local
            performers, thoughtful sound, and community energy collide.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.index} delay={idx * 0.05}>
              <Link
                href={pillar.href}
                className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[4px] border border-[#2A2A27] bg-[#141413] p-5 transition-all duration-300 hover:border-[#F15B36]/55 sm:min-h-[300px] sm:p-6 lg:min-h-[340px]"
              >
                {/* Atmospheric photography */}
                <Image
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover opacity-35 transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-55 motion-reduce:group-hover:scale-100"
                />

                {/* Layered dark vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-[#0B0B0A]/80 to-[#0B0B0A]/55"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between border-b border-[#F2EDE2]/10 pb-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9B89D9]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#9B89D9]" />
                      MIXTAPE
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-[2px] border border-[#F2EDE2]/15 bg-[#0B0B0A]/70 text-[#F2EDE2] transition-all duration-200 group-hover:border-[#F15B36] group-hover:bg-[#F15B36] group-hover:text-[#0B0B0A]">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-2xl font-bold uppercase tracking-[-0.02em] text-[#F2EDE2] transition-colors group-hover:text-[#F15B36]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#F2B728]">
                    {pillar.subtitle}
                  </p>
                </div>

                <p className="relative z-10 mt-8 font-sans text-sm leading-relaxed text-[#F2EDE2]/85">
                  {pillar.description}
                </p>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[2px] origin-left scale-x-0 bg-[#F15B36] transition-transform duration-300 group-hover:scale-x-100"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

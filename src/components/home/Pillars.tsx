import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PILLARS } from "@/lib/site-config";

export function Pillars() {
  return (
    <section
      id="what-we-do"
      className="bg-[#111111] py-14 md:py-32"
    >
      <div className="editorial-container">
        <div className="mb-12 flex flex-col gap-4 border-b border-[#292929] pb-8 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
              01 / WHAT WE DO
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-[-0.02em] text-[#F1EEE7] sm:text-4xl md:text-5xl">
              FOUR SIDES. ONE CULTURE.
              <span className="block text-[#8C8982]">
                MORE THAN MUSIC.
              </span>
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed text-[#8C8982] sm:text-base">
            Built as an independent music collective where live experiences,
            emerging talent, creative production, and community collide.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {PILLARS.map((pillar) => (
            <Link
              key={pillar.index}
              href={pillar.href}
              className="group relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[4px] border border-[#292929] bg-[#171717] p-5 transition-colors duration-300 hover:border-[#3D3D3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15B36] sm:min-h-[280px] sm:p-6 lg:min-h-[300px]"
            >
              {/* Atmospheric background photography */}
              <Image
                src={pillar.image}
                alt={pillar.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover opacity-30 transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-45 motion-reduce:group-hover:scale-100"
              />

              {/* Dark editorial vignette for crisp text legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/95 via-[#111111]/80 to-[#111111]/60 transition-opacity duration-300 group-hover:opacity-90"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.1em] text-[#F15B36]">
                    {pillar.index} /
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-[#9A9A9A] transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#F15B36]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 font-heading text-2xl font-bold uppercase tracking-[-0.02em] text-[#F1EEE7]">
                  {pillar.title}
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#F15B36]">
                  {pillar.subtitle}
                </p>
              </div>

              <p className="relative z-10 mt-8 font-sans text-sm leading-relaxed text-[#F1EEE7]/85">
                {pillar.description}
              </p>

              {/* Animated orange bottom accent reveal */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[2px] origin-left scale-x-0 bg-[#F15B36] transition-transform duration-300 group-hover:scale-x-100"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

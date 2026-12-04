import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

const CASSETTE_PATHWAYS = [
  {
    audience: "Artists",
    title: "Play with us",
    copy: "Send your demo and get on a lineup.",
    cta: "Apply ↗",
    href: "/get-involved?tab=artist",
  },
  {
    audience: "Fans",
    title: "Stay in the mix",
    copy: "First word on every new tape.",
    cta: "Join the list ↗",
    href: "/get-involved?tab=updates",
  },
  {
    audience: "Brands & venues",
    title: "Partner with us",
    copy: "Sponsor a night or host one.",
    cta: "Start a collab ↗",
    href: "/get-involved?tab=partner",
  },
  {
    audience: "Bookings",
    title: "Book us",
    copy: "Bring a Mixtape night to your event.",
    cta: "Send a brief ↗",
    href: "/get-involved?tab=contact",
  },
];

export function CommunityCTA() {
  return (
    <section
      id="record"
      className="bg-[#15191A] py-20 text-[#FFF7EE] md:py-28"
    >
      <div className="editorial-container flex flex-col gap-12">
        <Reveal className="flex max-w-[760px] flex-col gap-3.5">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#9C99C4]">
            Record with us
          </p>
          <h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] font-black uppercase leading-[0.9] text-[#FFF7EE]">
            The club is always open
          </h2>
        </Reveal>

        {/* 4 Tactile Cassette Shell Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CASSETTE_PATHWAYS.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 0.05}>
              <Link
                href={card.href}
                className="group flex h-full flex-col gap-3.5 rounded-[10px] border border-[#343B3F] bg-[#272D30] p-3.5 text-[#FFF7EE] transition-all duration-200 hover:-translate-y-1 hover:border-[#F6C83B]"
              >
                {/* Cream Cassette Label Header */}
                <div className="flex items-center justify-between rounded-[4px] bg-[#FFF7EE] px-3 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[#15191A]">
                  <span className="font-medium">{card.audience}</span>
                  <span className="h-2 w-2 rounded-full bg-[#F15B36]" />
                </div>

                {/* Tactile Twin-Spool Tape Window */}
                <div
                  aria-hidden="true"
                  className="flex h-12 items-center justify-between rounded-[30px] bg-[#15191A] px-5"
                >
                  <span className="h-[22px] w-[22px] rounded-full border-[3px] border-[#F6C83B] transition-transform duration-500 group-hover:rotate-90" />
                  <span className="mx-2.5 h-[2px] flex-1 bg-[#343B3F]" />
                  <span className="h-[22px] w-[22px] rounded-full border-[3px] border-[#9C99C4] transition-transform duration-500 group-hover:-rotate-90" />
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col gap-2 px-1.5 pt-1 pb-2.5">
                  <h3 className="font-display text-[32px] font-extrabold uppercase leading-none text-[#FFF7EE] sm:text-[34px]">
                    {card.title}
                  </h3>
                  <p className="font-sans text-[15px] leading-relaxed text-[#A3A9AD]">
                    {card.copy}
                  </p>
                  <span className="mt-auto pt-2 font-mono text-[13px] uppercase tracking-[0.06em] text-[#F6C83B] transition-transform group-hover:translate-x-0.5">
                    {card.cta}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

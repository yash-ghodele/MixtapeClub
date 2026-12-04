export const metadata = { title: "Terms & Conditions" };

const TERMS = [
  {
    idx: "01",
    title: "Community & Event Conduct",
    body: "MIXTAPE CLUB® gatherings are inclusive spaces built around respect for artists, venues, and attendees. Harassment or disruptive behavior may result in entry denial or removal.",
  },
  {
    idx: "02",
    title: "RSVPs & Capacity",
    body: "Free RSVPs are subject to venue capacity and door timings stated on each experience page.",
  },
  {
    idx: "03",
    title: "Photography & Content Rights",
    body: "All Mixtape Archive media is published with photographer credits and cleared rights. Contact us at mixtapeclub.events@gmail.com if you appear in an archive photograph and wish it removed.",
  },
];

export default function TermsPage() {
  return (
    <section className="py-12 md:py-24">
      <div className="editorial-container max-w-3xl space-y-8">
        <div className="border-b border-[#2A2A27] pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
            LEGAL / TERMS
          </p>
          <h1 className="mt-3 font-display text-4xl uppercase leading-[0.94] text-[#F2EDE2] sm:text-5xl">
            TERMS &amp; CONDITIONS.
          </h1>
        </div>

        <div className="space-y-4">
          {TERMS.map((item) => (
            <div
              key={item.idx}
              className="rounded-[4px] border border-[#2A2A27] bg-[#141413] p-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#F15B36]">
                {item.idx} {"//"} {item.title}
              </p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#F2EDE2]/85">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

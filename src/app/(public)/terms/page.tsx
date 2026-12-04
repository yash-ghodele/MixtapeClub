export const metadata = { title: "Terms & Conditions" };

const TERMS = [
  {
    title: "Community & Event Conduct",
    body: "MIXTAPE CLUB® gatherings are inclusive spaces built around respect for artists, venues, and attendees. Harassment or disruptive behavior may result in entry denial or removal.",
  },
  {
    title: "RSVPs & Capacity",
    body: "Free RSVPs are subject to venue capacity and door timings stated on each experience page.",
  },
  {
    title: "Photography & Content Rights",
    body: "All Mixtape Archive media is published with photographer credits and cleared rights. Contact us at mixtapeclub.events@gmail.com if you appear in an archive photograph and wish it removed.",
  },
];

export default function TermsPage() {
  return (
    <section className="py-12 md:py-24">
      <div className="editorial-container max-w-3xl space-y-8">
        <div className="border-b border-[#343B3F] pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9C99C4]">
            Legal · Terms
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.02em] text-[#FFF7EE] sm:text-5xl">
            TERMS &amp; CONDITIONS.
          </h1>
        </div>

        <div className="space-y-4">
          {TERMS.map((item) => (
            <div
              key={item.title}
              className="rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#F6C83B]">
                {item.title}
              </p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#D9D3CA]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <section className="py-12 md:py-24">
      <div className="editorial-container max-w-3xl space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
          LEGAL / TERMS
        </p>
        <h1 className="font-display text-4xl uppercase text-[#F1EEE7] sm:text-5xl">
          TERMS &amp; CONDITIONS.
        </h1>
        <div className="space-y-4 font-sans text-sm leading-relaxed text-[#8C8982]">
          <p>
            <strong className="text-[#F1EEE7]">1. Community &amp; Event Conduct:</strong>{" "}
            MIXTAPE CLUB® gatherings are inclusive spaces built around respect
            for artists, venues, and attendees. Harassment or disruptive behavior
            may result in entry denial or removal.
          </p>
          <p>
            <strong className="text-[#F1EEE7]">2. RSVPs &amp; Capacity:</strong>{" "}
            Free RSVPs are subject to venue capacity and door timings stated on
            each experience page.
          </p>
          <p>
            <strong className="text-[#F1EEE7]">3. Photography &amp; Content Rights:</strong>{" "}
            All Mixtape Archive media is published with photographer credits and
            cleared rights. Contact us if you appear in an archive photograph and
            wish it removed.
          </p>
        </div>
      </div>
    </section>
  );
}

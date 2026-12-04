import Link from "next/link";

export const metadata = { title: "Privacy Policy" };

const SECTIONS = [
  {
    title: "Marketing Consent",
    body: (
      <>
        Email and WhatsApp update checkboxes are unchecked by default and
        recorded with a timestamp and policy version. You may opt out anytime via{" "}
        <Link href="/unsubscribe" className="text-[#F6C83B] underline hover:text-[#FFF7EE]">
          /unsubscribe
        </Link>
        .
      </>
    ),
  },
  {
    title: "Artist Submissions & Media",
    body: "Links and bios shared in artist applications are used solely for lineup curation and event coordination unless additional feature permissions are agreed with you.",
  },
  {
    title: "Data Deletion Requests",
    body: "Contact mixtapeclub.events@gmail.com or DM @mixtapeclub.live to request export or deletion of your stored contact records.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="py-12 md:py-24">
      <div className="editorial-container max-w-3xl space-y-8">
        <div className="border-b border-[#343B3F] pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9C99C4]">
            Legal · Policy v1.0-2026-12
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.02em] text-[#FFF7EE] sm:text-5xl">
            PRIVACY POLICY.
          </h1>
          <p className="mt-4 font-sans text-base leading-relaxed text-[#A3A9AD]">
            MIXTAPE CLUB® collects only the information you explicitly provide
            when RSVPing to an experience, joining the Stay in the Mix waitlist,
            submitting an artist application, or sending a partnership enquiry.
          </p>
        </div>

        <div className="space-y-4">
          {SECTIONS.map((item) => (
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

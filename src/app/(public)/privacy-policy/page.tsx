import Link from "next/link";

export const metadata = { title: "Privacy Policy" };

const SECTIONS = [
  {
    idx: "01",
    title: "Marketing Consent",
    body: (
      <>
        Email and WhatsApp update checkboxes are unchecked by default and
        recorded with a timestamp and policy version. You may opt out anytime via{" "}
        <Link href="/unsubscribe" className="text-[#F15B36] underline">
          /unsubscribe
        </Link>
        .
      </>
    ),
  },
  {
    idx: "02",
    title: "Artist Submissions & Media",
    body: "Links and bios shared in artist applications are used solely for lineup curation and event coordination unless additional feature permissions are agreed with you.",
  },
  {
    idx: "03",
    title: "Data Deletion Requests",
    body: "Contact mixtapeclub.events@gmail.com or DM @mixtapeclub.live to request export or deletion of your stored contact records.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="py-12 md:py-24">
      <div className="editorial-container max-w-3xl space-y-8">
        <div className="border-b border-[#2A2A27] pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
            LEGAL / POLICY VERSION v1.0-2026-12
          </p>
          <h1 className="mt-3 font-display text-4xl uppercase leading-[0.94] text-[#F2EDE2] sm:text-5xl">
            PRIVACY POLICY.
          </h1>
          <p className="mt-4 font-sans text-base leading-relaxed text-[#9E998E]">
            MIXTAPE CLUB® collects only the information you explicitly provide
            when RSVPing to an experience, joining the Stay in the Mix waitlist,
            submitting an artist application, or sending a partnership enquiry.
          </p>
        </div>

        <div className="space-y-4">
          {SECTIONS.map((item) => (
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

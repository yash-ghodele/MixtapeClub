import Link from "next/link";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <section className="py-12 md:py-24">
      <div className="editorial-container max-w-3xl space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
          LEGAL / POLICY VERSION v1.0-2026-12
        </p>
        <h1 className="font-display text-4xl uppercase text-[#F1EEE7] sm:text-5xl">
          PRIVACY POLICY.
        </h1>
        <p className="font-sans text-base leading-relaxed text-[#F1EEE7]/85">
          MIXTAPE CLUB® collects only the information you explicitly provide
          when RSVPing to an experience, joining the Stay in the Mix waitlist,
          submitting an artist application, or sending a partnership enquiry.
        </p>
        <div className="space-y-4 font-sans text-sm leading-relaxed text-[#8C8982]">
          <p>
            <strong className="text-[#F1EEE7]">1. Marketing Consent:</strong>{" "}
            Email and WhatsApp update checkboxes are unchecked by default and
            recorded with a timestamp and policy version. You may opt out
            anytime via{" "}
            <Link href="/unsubscribe" className="text-[#F15B36] underline">
              /unsubscribe
            </Link>
            .
          </p>
          <p>
            <strong className="text-[#F1EEE7]">2. Artist Submissions &amp; Media:</strong>{" "}
            Links and bios shared in artist applications are used solely for
            lineup curation and event coordination unless additional feature
            permissions are agreed with you.
          </p>
          <p>
            <strong className="text-[#F1EEE7]">3. Data Deletion Requests:</strong>{" "}
            Contact mixtapeclub.events@gmail.com or DM @mixtapeclub.live to request
            export or deletion of your stored contact records.
          </p>
        </div>
      </div>
    </section>
  );
}

import { UnsubscribeForm } from "@/components/forms/UnsubscribeForm";

export const metadata = { title: "Unsubscribe" };

export default function UnsubscribePage() {
  return (
    <section className="py-12 md:py-24">
      <div className="editorial-container max-w-2xl space-y-6">
        <div className="border-b border-[#2A2A27] pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
            PREFERENCES / OPT-OUT
          </p>
          <h1 className="mt-3 font-display text-4xl uppercase leading-[0.94] text-[#F2EDE2] sm:text-5xl">
            MANAGE UPDATES.
          </h1>
          <p className="mt-4 font-sans text-base text-[#9E998E]">
            Opt out of MIXTAPE CLUB® email announcements or WhatsApp event alerts
            at any time.
          </p>
        </div>
        <UnsubscribeForm />
      </div>
    </section>
  );
}

import { UnsubscribeForm } from "@/components/forms/UnsubscribeForm";

export const metadata = { title: "Unsubscribe" };

export default function UnsubscribePage() {
  return (
    <section className="py-12 md:py-24">
      <div className="editorial-container max-w-2xl space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
          PREFERENCES / OPT-OUT
        </p>
        <h1 className="font-display text-4xl uppercase text-[#F1EEE7] sm:text-5xl">
          MANAGE UPDATES.
        </h1>
        <p className="font-sans text-base text-[#8C8982]">
          Opt out of MIXTAPE CLUB® email announcements or WhatsApp event alerts
          at any time.
        </p>
        <UnsubscribeForm />
      </div>
    </section>
  );
}

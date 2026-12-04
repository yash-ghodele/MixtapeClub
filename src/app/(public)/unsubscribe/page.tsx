import { UnsubscribeForm } from "@/components/forms/UnsubscribeForm";

export const metadata = { title: "Unsubscribe" };

export default function UnsubscribePage() {
  return (
    <section className="py-12 md:py-24">
      <div className="editorial-container max-w-2xl space-y-6">
        <div className="border-b border-[#343B3F] pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9C99C4]">
            Preferences · Opt-out
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.02em] text-[#FFF7EE] sm:text-5xl">
            MANAGE UPDATES.
          </h1>
          <p className="mt-4 font-sans text-base text-[#A3A9AD]">
            Opt out of MIXTAPE CLUB® email announcements or WhatsApp event alerts
            at any time.
          </p>
        </div>
        <UnsubscribeForm />
      </div>
    </section>
  );
}

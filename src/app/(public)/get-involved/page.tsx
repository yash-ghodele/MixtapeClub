import { Suspense } from "react";
import { GetInvolvedTabs } from "@/components/forms/GetInvolvedTabs";

export const metadata = {
  title: "Get Involved",
  description:
    "Join the Stay in the Mix waitlist, apply to perform with MIXTAPE CLUB®, or enquire about venue and brand partnerships.",
};

export default function GetInvolvedPage() {
  return (
    <section className="py-12 md:py-24">
      <div className="editorial-container max-w-4xl">
        <div className="mb-10 border-b border-[#2A2A27] pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
            06 / GET INVOLVED
          </p>
          <h1 className="mt-3 font-display text-4xl uppercase leading-[0.94] tracking-[-0.025em] text-[#F2EDE2] sm:text-6xl">
            YOU BELONG IN THE MIX.
          </h1>
          <p className="mt-4 font-sans text-base leading-relaxed text-[#9E998E] sm:text-lg">
            Join the updates list, submit your music to perform at our next
            session, or reach out for venue, brand, and event collaborations.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-[4px] border border-[#2A2A27] bg-[#141413] p-8 font-mono text-xs uppercase tracking-[0.08em] text-[#9E998E]">
              LOADING FORM...
            </div>
          }
        >
          <GetInvolvedTabs />
        </Suspense>
      </div>
    </section>
  );
}

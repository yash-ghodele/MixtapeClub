"use client";

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { trackAnalyticsEvent } from "@/lib/analytics/gtag";

interface RsvpFormProps {
  eventId: string;
  eventTitle: string;
}

export function RsvpForm({ eventId, eventTitle }: RsvpFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [guestCount, setGuestCount] = useState(1);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [emailMarketingConsent, setEmailMarketingConsent] = useState(false);
  const [whatsappMarketingConsent, setWhatsappMarketingConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<{
    rsvpCode: string;
    alreadyRegistered?: boolean;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/events/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId,
          name,
          email,
          phone,
          guestCount,
          privacyAccepted,
          emailMarketingConsent,
          whatsappMarketingConsent,
        }),
      });

      const isJson = res.headers
        .get("content-type")
        ?.includes("application/json");
      const payload = isJson
        ? ((await res.json()) as {
            error?: string;
            rsvpCode?: string;
            alreadyRegistered?: boolean;
          })
        : {};

      if (!res.ok || !payload.rsvpCode) {
        setError(
          payload.error ||
            "Could not complete online RSVP right now. Email mixtapeclub.events@gmail.com or DM @mixtapeclub.live."
        );
        return;
      }

      trackAnalyticsEvent("submit_rsvp", {
        event_id: eventId,
        guest_count: guestCount,
      });
      setConfirmed({
        rsvpCode: payload.rsvpCode,
        alreadyRegistered: payload.alreadyRegistered,
      });
    } catch {
      setError("Network error while submitting RSVP. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmed) {
    return (
      <div className="rounded-[4px] border border-[#22C55E]/40 bg-[#171717] p-6">
        <div className="flex items-center gap-2.5 text-[#22C55E]">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <p className="font-mono text-xs uppercase tracking-[0.08em]">
            {confirmed.alreadyRegistered ? "ALREADY REGISTERED" : "RSVP CONFIRMED"}
          </p>
        </div>
        <h3 className="mt-3 font-heading text-2xl font-bold text-[#F1EEE7]">
          SEE YOU AT {eventTitle}
        </h3>
        <p className="mt-2 font-sans text-sm text-[#8C8982]">
          Save your confirmation code below. A copy has also been sent to{" "}
          <span className="text-[#F1EEE7]">{email}</span>.
        </p>
        <div className="mt-4 rounded-[2px] border border-[#292929] bg-[#111111] px-4 py-3 font-mono text-sm tracking-[0.1em] text-[#F15B36]">
          {confirmed.rsvpCode}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[4px] border border-[#2A2A27] bg-[#141413] p-5 sm:p-6"
    >
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#F15B36]">
          FREE ENTRY RSVP
        </p>
        <h3 className="mt-1 font-heading text-2xl font-bold uppercase text-[#F1EEE7]">
          RESERVE YOUR SPOT
        </h3>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-[2px] border border-[#EF4444]/40 bg-[#EF4444]/10 px-3.5 py-2.5 font-sans text-sm text-[#FCA5A5]"
        >
          {error}
        </div>
      )}

      <div>
        <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#8C8982]">
          Full Name *
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="mt-1.5 w-full rounded-[2px] border border-[#2A2A27] bg-[#1C1C1A] px-3.5 py-2.5 text-base text-[#F2EDE2] placeholder:text-[#706C64] transition-colors focus:border-[#F15B36] focus:bg-[#0B0B0A] focus:outline-none"
        />
      </div>

      <div>
        <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#8C8982]">
          Email *
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="mt-1.5 w-full rounded-[2px] border border-[#2A2A27] bg-[#1C1C1A] px-3.5 py-2.5 text-base text-[#F2EDE2] placeholder:text-[#706C64] transition-colors focus:border-[#F15B36] focus:bg-[#0B0B0A] focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#8C8982]">
            WhatsApp / Phone
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="mt-1.5 w-full rounded-[2px] border border-[#2A2A27] bg-[#1C1C1A] px-3.5 py-2.5 text-base text-[#F2EDE2] placeholder:text-[#706C64] transition-colors focus:border-[#F15B36] focus:bg-[#0B0B0A] focus:outline-none"
          />
        </div>
        <div>
          <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#8C8982]">
            Spots
          </label>
          <select
            value={guestCount}
            onChange={(e) => setGuestCount(Number(e.target.value))}
            className="mt-1.5 w-full rounded-[2px] border border-[#2A2A27] bg-[#1C1C1A] px-3.5 py-2.5 text-base text-[#F2EDE2] focus:border-[#F15B36] focus:bg-[#0B0B0A] focus:outline-none"
          >
            <option value={1}>1 Person</option>
            <option value={2}>2 People</option>
          </select>
        </div>
      </div>

      <div className="space-y-2.5 border-t border-[#292929] pt-3 text-xs text-[#8C8982]">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={privacyAccepted}
            onChange={(e) => setPrivacyAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#F15B36]"
          />
          <span>
            I accept the{" "}
            <Link href="/privacy-policy" className="text-[#F1EEE7] underline">
              Privacy Policy
            </Link>{" "}
            &amp;{" "}
            <Link href="/terms" className="text-[#F1EEE7] underline">
              Terms
            </Link>
            . *
          </span>
        </label>

        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={emailMarketingConsent}
            onChange={(e) => setEmailMarketingConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#F15B36]"
          />
          <span>Send me email updates on upcoming MIXTAPE CLUB® sessions.</span>
        </label>

        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={whatsappMarketingConsent}
            onChange={(e) => setWhatsappMarketingConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#F15B36]"
          />
          <span>Send me WhatsApp reminders &amp; community drop alerts.</span>
        </label>
      </div>

      <Button type="submit" disabled={submitting} className="w-full" size="lg">
        {submitting ? "RESERVING SPOT..." : "CONFIRM RSVP"}
      </Button>
    </form>
  );
}

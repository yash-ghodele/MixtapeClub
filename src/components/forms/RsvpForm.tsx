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
      <div className="rounded-[4px] border border-[#22C55E]/40 bg-[#1C2124] p-6">
        <div className="flex items-center gap-2.5 text-[#22C55E]">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <p className="font-mono text-xs uppercase tracking-[0.08em]">
            {confirmed.alreadyRegistered ? "ALREADY REGISTERED" : "RSVP CONFIRMED"}
          </p>
        </div>
        <h3 className="mt-3 font-display text-2xl font-extrabold uppercase text-[#FFF7EE]">
          SEE YOU AT {eventTitle}
        </h3>
        <p className="mt-2 font-sans text-sm text-[#A3A9AD]">
          Save your confirmation code below. A copy has also been sent to{" "}
          <span className="text-[#FFF7EE]">{email}</span>.
        </p>
        <div className="mt-4 rounded-[4px] border border-[#343B3F] bg-[#15191A] px-4 py-3 font-mono text-sm tracking-[0.1em] text-[#F6C83B]">
          {confirmed.rsvpCode}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-5 sm:p-6"
    >
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#9C99C4]">
          FREE ENTRY RSVP
        </p>
        <h3 className="mt-1 font-display text-2xl font-extrabold uppercase text-[#FFF7EE]">
          RESERVE YOUR SPOT
        </h3>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-[4px] border border-[#EF4444]/40 bg-[#EF4444]/10 px-3.5 py-2.5 font-sans text-sm text-[#FCA5A5]"
        >
          {error}
        </div>
      )}

      <div>
        <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
          Full Name *
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="mt-1.5 w-full rounded-[4px] border border-[#343B3F] bg-[#15191A] px-3.5 py-2.5 text-base text-[#FFF7EE] placeholder:text-[#A3A9AD]/50 transition-colors focus:border-[#F6C83B] focus:outline-none"
        />
      </div>

      <div>
        <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
          Email *
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="mt-1.5 w-full rounded-[4px] border border-[#343B3F] bg-[#15191A] px-3.5 py-2.5 text-base text-[#FFF7EE] placeholder:text-[#A3A9AD]/50 transition-colors focus:border-[#F6C83B] focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
            WhatsApp / Phone
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="mt-1.5 w-full rounded-[4px] border border-[#343B3F] bg-[#15191A] px-3.5 py-2.5 text-base text-[#FFF7EE] placeholder:text-[#A3A9AD]/50 transition-colors focus:border-[#F6C83B] focus:outline-none"
          />
        </div>
        <div>
          <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
            Spots
          </label>
          <select
            value={guestCount}
            onChange={(e) => setGuestCount(Number(e.target.value))}
            className="mt-1.5 w-full rounded-[4px] border border-[#343B3F] bg-[#15191A] px-3.5 py-2.5 text-base text-[#FFF7EE] focus:border-[#F6C83B] focus:outline-none"
          >
            <option value={1}>1 Person</option>
            <option value={2}>2 People</option>
          </select>
        </div>
      </div>

      <div className="space-y-2.5 border-t border-[#343B3F] pt-3 text-xs text-[#A3A9AD]">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={privacyAccepted}
            onChange={(e) => setPrivacyAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#F6C83B]"
          />
          <span>
            I accept the{" "}
            <Link href="/privacy-policy" className="text-[#FFF7EE] underline hover:text-[#F6C83B]">
              Privacy Policy
            </Link>{" "}
            &amp;{" "}
            <Link href="/terms" className="text-[#FFF7EE] underline hover:text-[#F6C83B]">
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
            className="mt-0.5 h-4 w-4 accent-[#F6C83B]"
          />
          <span>Send me email updates on upcoming MIXTAPE CLUB® sessions.</span>
        </label>

        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={whatsappMarketingConsent}
            onChange={(e) => setWhatsappMarketingConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#F6C83B]"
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

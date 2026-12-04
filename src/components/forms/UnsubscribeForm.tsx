"use client";

import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function UnsubscribeForm() {
  const [email, setEmail] = useState("");
  const [optOutEmail, setOptOutEmail] = useState(true);
  const [optOutWhatsapp, setOptOutWhatsapp] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setMessage(null);

    try {
      const res = await fetch("/api/forms/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, optOutEmail, optOutWhatsapp }),
      });
      const isJson = res.headers
        .get("content-type")
        ?.includes("application/json");
      const json = isJson
        ? ((await res.json()) as { error?: string; message?: string })
        : {};
      if (!res.ok) {
        setError(
          json.error ||
            "Could not update preferences automatically. Email mixtapeclub.events@gmail.com to opt out immediately."
        );
        return;
      }
      setMessage(
        json.message || "Preferences updated."
      );
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg space-y-4 rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-6"
    >
      {error && (
        <div className="rounded-[2px] border border-[#EF4444]/40 bg-[#EF4444]/10 p-3 text-sm text-[#FCA5A5]">
          {error}
        </div>
      )}
      {message && (
        <div className="flex items-start gap-2.5 rounded-[2px] border border-[#22C55E]/40 bg-[#15191A] p-4 text-sm text-[#FFF7EE]">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
          <span>{message}</span>
        </div>
      )}

      <div>
        <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
          Registered Email *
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

      <div className="space-y-2 text-xs text-[#A3A9AD]">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={optOutEmail}
            onChange={(e) => setOptOutEmail(e.target.checked)}
            className="h-4 w-4 accent-[#F6C83B]"
          />
          <span>Opt out of email announcements</span>
        </label>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={optOutWhatsapp}
            onChange={(e) => setOptOutWhatsapp(e.target.checked)}
            className="h-4 w-4 accent-[#F6C83B]"
          />
          <span>Opt out of WhatsApp updates</span>
        </label>
      </div>

      <Button type="submit" disabled={submitting} size="md">
        {submitting ? "UPDATING..." : "UPDATE PREFERENCES"}
      </Button>
    </form>
  );
}

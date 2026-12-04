"use client";

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { trackAnalyticsEvent } from "@/lib/analytics/gtag";
import { SITE_CONFIG } from "@/lib/site-config";

type TabId = "updates" | "artist" | "partner" | "contact";

const GENRE_OPTIONS = [
  "Indie / Acoustic",
  "Hindi / Sufi",
  "Alternative Rock",
  "Hip-Hop / Rap",
  "Electronic / Synth",
  "Open Mic / Spoken",
];

function ConsentCheckboxes({
  privacyAccepted,
  setPrivacyAccepted,
  emailConsent,
  setEmailConsent,
  whatsappConsent,
  setWhatsappConsent,
  showMarketing = true,
}: {
  privacyAccepted: boolean;
  setPrivacyAccepted: (v: boolean) => void;
  emailConsent?: boolean;
  setEmailConsent?: (v: boolean) => void;
  whatsappConsent?: boolean;
  setWhatsappConsent?: (v: boolean) => void;
  showMarketing?: boolean;
}) {
  return (
    <div className="space-y-2.5 border-t border-[#343B3F] pt-4 text-xs text-[#A3A9AD]">
      <label className="flex items-start gap-2.5 cursor-pointer">
        <input
          type="checkbox"
          required
          checked={privacyAccepted}
          onChange={(e) => setPrivacyAccepted(e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[#F6C83B]"
        />
        <span>
          I agree to the{" "}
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

      {showMarketing && setEmailConsent && setWhatsappConsent && (
        <>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={emailConsent}
              onChange={(e) => setEmailConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#F6C83B]"
            />
            <span>Opt in to email event announcements (unsubscribe anytime).</span>
          </label>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={whatsappConsent}
              onChange={(e) => setWhatsappConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#F6C83B]"
            />
            <span>Opt in to WhatsApp updates for jam nights &amp; open mics.</span>
          </label>
        </>
      )}
    </div>
  );
}

function resolveTab(param: string | null): TabId {
  if (
    param === "artist" ||
    param === "partner" ||
    param === "contact" ||
    param === "updates"
  ) {
    return param;
  }
  return "updates";
}

export function GetInvolvedTabs() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab = resolveTab(searchParams.get("tab"));

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Waitlist state
  const [wlName, setWlName] = useState("");
  const [wlEmail, setWlEmail] = useState("");
  const [wlPhone, setWlPhone] = useState("");
  const [wlCity, setWlCity] = useState("Chhatrapati Sambhajinagar");
  const [wlGenres, setWlGenres] = useState<string[]>([]);
  const [wlPrivacy, setWlPrivacy] = useState(false);
  const [wlEmailConsent, setWlEmailConsent] = useState(false);
  const [wlWhatsappConsent, setWlWhatsappConsent] = useState(false);

  // Artist Application state
  const [arStageName, setArStageName] = useState("");
  const [arContactName, setArContactName] = useState("");
  const [arEmail, setArEmail] = useState("");
  const [arPhone, setArPhone] = useState("");
  const [arCity, setArCity] = useState("Chhatrapati Sambhajinagar");
  const [arGenres, setArGenres] = useState<string[]>(["Indie / Acoustic"]);
  const [arLink, setArLink] = useState("");
  const [arBio, setArBio] = useState("");
  const [arExperience, setArExperience] = useState("");
  const [arMediaConsent, setArMediaConsent] = useState(false);
  const [arPrivacy, setArPrivacy] = useState(false);
  const [arEmailConsent, setArEmailConsent] = useState(false);
  const [arWhatsappConsent, setArWhatsappConsent] = useState(false);

  // Partner / Contact state
  const [ptType, setPtType] = useState<
    "sponsor" | "venue" | "production" | "creative_collab" | "event_booking" | "general"
  >(tab === "contact" ? "general" : "venue");
  const [ptOrg, setPtOrg] = useState("");
  const [ptName, setPtName] = useState("");
  const [ptEmail, setPtEmail] = useState("");
  const [ptPhone, setPtPhone] = useState("");
  const [ptScale, setPtScale] = useState("");
  const [ptMessage, setPtMessage] = useState("");
  const [ptPrivacy, setPtPrivacy] = useState(false);

  function switchTab(next: TabId) {
    setError(null);
    setFallbackMailto(null);
    setSuccessMsg(null);
    if (next === "contact") setPtType("general");
    if (next === "partner" && ptType === "general") setPtType("venue");
    router.replace(
      next === "updates" ? "/get-involved" : `/get-involved?tab=${next}`,
      { scroll: false }
    );
  }

  function toggleGenre(list: string[], setList: (v: string[]) => void, g: string) {
    setList(list.includes(g) ? list.filter((x) => x !== g) : [...list, g]);
  }

  async function submitJson(url: string, body: Record<string, unknown>) {
    setError(null);
    setFallbackMailto(null);
    setSuccessMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const isJson = res.headers
        .get("content-type")
        ?.includes("application/json");
      const json = isJson
        ? ((await res.json()) as {
            error?: string;
            message?: string;
            code?: string;
          })
        : {};
      if (!res.ok) {
        if (res.status === 404 || res.status === 503 || json.code === "BACKEND_UNCONFIGURED") {
          const subject = encodeURIComponent(
            `MIXTAPE CLUB® (${tab.toUpperCase()})`
          );
          const summary = encodeURIComponent(
            Object.entries(body)
              .filter(([k, v]) => !k.includes("Consent") && !k.includes("Accepted") && v)
              .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : String(v)}`)
              .join("\n")
          );
          setFallbackMailto(
            `mailto:${SITE_CONFIG.socials.email}?subject=${subject}&body=${summary}`
          );
          setError(
            json.error ||
              "Online submission backend is awaiting configuration. You can send your details directly via email below."
          );
        } else {
          setError(json.error || "Submission failed. Please check your details.");
        }
        return;
      }
      if (url.includes("waitlist")) trackAnalyticsEvent("waitlist_signup");
      if (url.includes("artist-application")) trackAnalyticsEvent("artist_app_submit");
      if (url.includes("partnership")) trackAnalyticsEvent("partnership_enquiry_submit");
      setSuccessMsg(json.message || "Submitted successfully.");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "mt-1.5 w-full rounded-[4px] border border-[#343B3F] bg-[#15191A] px-3.5 py-2.5 text-base text-[#FFF7EE] placeholder:text-[#A3A9AD]/50 transition-colors focus:border-[#F6C83B] focus:outline-none";

  return (
    <div>
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Get involved pathways"
        className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {[
          { id: "updates" as const, label: "STAY IN THE MIX" },
          { id: "artist" as const, label: "ARTIST SUBMISSION" },
          { id: "partner" as const, label: "PARTNERSHIPS" },
          { id: "contact" as const, label: "CONTACT / BOOKING" },
        ].map((item) => (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={tab === item.id}
            onClick={() => switchTab(item.id)}
            className={`rounded-[4px] border px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer sm:px-4 sm:py-3 sm:text-xs sm:tracking-[0.08em] ${
              tab === item.id
                ? "border-[#F6C83B] bg-[#F6C83B] font-medium text-[#15191A]"
                : "border-[#343B3F] bg-[#1C2124] text-[#D9D3CA] hover:border-[#F6C83B]/60"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 space-y-2 rounded-[2px] border border-[#EF4444]/40 bg-[#EF4444]/10 px-4 py-3 text-sm text-[#FCA5A5]"
        >
          <p>{error}</p>
          {fallbackMailto && (
            <div className="flex flex-wrap gap-3 pt-1 font-mono text-xs uppercase tracking-[0.06em]">
              <a
                href={fallbackMailto}
                className="text-[#F6C83B] underline hover:text-[#FFF7EE]"
              >
                SEND VIA EMAIL ↗
              </a>
              <a
                href={SITE_CONFIG.socials.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFF7EE] underline hover:text-[#F6C83B]"
              >
                DM {SITE_CONFIG.socials.instagramHandle} ↗
              </a>
            </div>
          )}
        </div>
      )}

      {successMsg && (
        <div className="mb-6 flex items-start gap-3 rounded-[4px] border border-[#22C55E]/40 bg-[#1C2124] p-5 text-[#22C55E]">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em]">
              RECEIVED
            </p>
            <p className="mt-1 font-sans text-sm text-[#FFF7EE]">{successMsg}</p>
          </div>
        </div>
      )}

      {tab === "updates" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitJson("/api/forms/waitlist", {
              name: wlName,
              email: wlEmail,
              phone: wlPhone,
              city: wlCity,
              genrePreferences: wlGenres,
              privacyAccepted: wlPrivacy,
              emailMarketingConsent: wlEmailConsent,
              whatsappMarketingConsent: wlWhatsappConsent,
            });
          }}
          className="space-y-5 rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-5 sm:p-8"
        >
          <div>
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#FFF7EE]">
              STAY IN THE MIX — COMMUNITY WAITLIST
            </h2>
            <p className="mt-1 font-sans text-sm text-[#A3A9AD]">
              Hear first when new jam nights, open mics, and acoustic sessions drop.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                Full Name *
              </label>
              <input
                required
                value={wlName}
                onChange={(e) => setWlName(e.target.value)}
                placeholder="Your name"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                Email *
              </label>
              <input
                type="email"
                required
                value={wlEmail}
                onChange={(e) => setWlEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                WhatsApp Number
              </label>
              <input
                type="tel"
                value={wlPhone}
                onChange={(e) => setWlPhone(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                City *
              </label>
              <input
                required
                value={wlCity}
                onChange={(e) => setWlCity(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
              Sounds You Love
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {GENRE_OPTIONS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => toggleGenre(wlGenres, setWlGenres, g)}
                  className={`rounded-[4px] border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer ${
                    wlGenres.includes(g)
                      ? "border-[#F6C83B] bg-[#F6C83B]/15 text-[#F6C83B]"
                      : "border-[#343B3F] bg-[#272D30] text-[#D9D3CA] hover:border-[#9C99C4]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <ConsentCheckboxes
            privacyAccepted={wlPrivacy}
            setPrivacyAccepted={setWlPrivacy}
            emailConsent={wlEmailConsent}
            setEmailConsent={setWlEmailConsent}
            whatsappConsent={wlWhatsappConsent}
            setWhatsappConsent={setWlWhatsappConsent}
          />

          <Button type="submit" disabled={submitting} size="lg">
            {submitting ? "SUBMITTING..." : "JOIN THE MIX"}
          </Button>
        </form>
      )}

      {tab === "artist" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitJson("/api/forms/artist-application", {
              artistName: arStageName,
              contactName: arContactName,
              email: arEmail,
              phone: arPhone,
              city: arCity,
              genres: arGenres,
              bio: arBio,
              performanceLinks: [arLink],
              pastExperience: arExperience,
              mediaUsageConsent: arMediaConsent,
              privacyAccepted: arPrivacy,
              emailMarketingConsent: arEmailConsent,
              whatsappMarketingConsent: arWhatsappConsent,
            });
          }}
          className="space-y-5 rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-5 sm:p-8"
        >
          <div>
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#FFF7EE]">
              PERFORM WITH MIXTAPE CLUB®
            </h2>
            <p className="mt-1 font-sans text-sm text-[#A3A9AD]">
              Singers, acoustic acts, bands, beatboxers, and producers—share your links.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                Stage / Band Name *
              </label>
              <input
                required
                value={arStageName}
                onChange={(e) => setArStageName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                Contact Person *
              </label>
              <input
                required
                value={arContactName}
                onChange={(e) => setArContactName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                Email *
              </label>
              <input
                type="email"
                required
                value={arEmail}
                onChange={(e) => setArEmail(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={arPhone}
                onChange={(e) => setArPhone(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                City *
              </label>
              <input
                required
                value={arCity}
                onChange={(e) => setArCity(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                Demo / Live Video URL (Instagram, YouTube, Spotify) *
              </label>
              <input
                type="url"
                required
                value={arLink}
                onChange={(e) => setArLink(e.target.value)}
                placeholder="https://instagram.com/..."
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
              Genres *
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {GENRE_OPTIONS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => toggleGenre(arGenres, setArGenres, g)}
                  className={`rounded-[4px] border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer ${
                    arGenres.includes(g)
                      ? "border-[#F6C83B] bg-[#F6C83B]/15 text-[#F6C83B]"
                      : "border-[#343B3F] bg-[#272D30] text-[#D9D3CA] hover:border-[#9C99C4]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
              About Your Sound *
            </label>
            <textarea
              required
              rows={3}
              value={arBio}
              onChange={(e) => setArBio(e.target.value)}
              placeholder="Tell us about your music, instruments, or set format..."
              className={inputClass}
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
              Past Live / Open-Mic Experience (Optional)
            </label>
            <textarea
              rows={2}
              value={arExperience}
              onChange={(e) => setArExperience(e.target.value)}
              className={inputClass}
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[#A3A9AD] cursor-pointer">
            <input
              type="checkbox"
              required
              checked={arMediaConsent}
              onChange={(e) => setArMediaConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#F6C83B]"
            />
            <span>
              I confirm I hold rights to the submitted links and grant MIXTAPE CLUB® permission to review them for lineup curation. *
            </span>
          </label>

          <ConsentCheckboxes
            privacyAccepted={arPrivacy}
            setPrivacyAccepted={setArPrivacy}
            emailConsent={arEmailConsent}
            setEmailConsent={setArEmailConsent}
            whatsappConsent={arWhatsappConsent}
            setWhatsappConsent={setArWhatsappConsent}
          />

          <Button type="submit" disabled={submitting} size="lg">
            {submitting ? "SENDING APPLICATION..." : "SUBMIT ARTIST APPLICATION"}
          </Button>
        </form>
      )}

      {(tab === "partner" || tab === "contact") && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitJson("/api/forms/partnership", {
              type: ptType,
              organizationName: ptOrg,
              contactName: ptName,
              email: ptEmail,
              phone: ptPhone,
              budgetOrScale: ptScale,
              message: ptMessage,
              privacyAccepted: ptPrivacy,
            });
          }}
          className="space-y-5 rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-5 sm:p-8"
        >
          <div>
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#FFF7EE]">
              {tab === "partner"
                ? "PARTNER OR COLLABORATE WITH US"
                : "GENERAL ENQUIRIES & BOOKINGS"}
            </h2>
            <p className="mt-1 font-sans text-sm text-[#A3A9AD]">
              Venues, audio partners, brand sponsors, and event bookings.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                Enquiry Type *
              </label>
              <select
                value={ptType}
                onChange={(e) =>
                  setPtType(
                    e.target.value as
                      | "sponsor"
                      | "venue"
                      | "production"
                      | "creative_collab"
                      | "event_booking"
                      | "general"
                  )
                }
                className={inputClass}
              >
                <option value="venue">Venue Partnership</option>
                <option value="sponsor">Brand Sponsorship</option>
                <option value="production">Sound / Lighting / Production</option>
                <option value="creative_collab">Creative Collaboration</option>
                <option value="event_booking">Book MIXTAPE CLUB® for an Event</option>
                <option value="general">General Enquiry</option>
              </select>
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                Organization / Venue Name
              </label>
              <input
                value={ptOrg}
                onChange={(e) => setPtOrg(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                Your Name *
              </label>
              <input
                required
                value={ptName}
                onChange={(e) => setPtName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                Email *
              </label>
              <input
                type="email"
                required
                value={ptEmail}
                onChange={(e) => setPtEmail(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                Phone / WhatsApp
              </label>
              <input
                type="tel"
                value={ptPhone}
                onChange={(e) => setPtPhone(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
                Estimated Scale / Dates (Optional)
              </label>
              <input
                value={ptScale}
                onChange={(e) => setPtScale(e.target.value)}
                placeholder="e.g. 150 pax · Jan 2027"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
              Message *
            </label>
            <textarea
              required
              rows={4}
              value={ptMessage}
              onChange={(e) => setPtMessage(e.target.value)}
              placeholder="Tell us about the venue, event idea, or collaboration..."
              className={inputClass}
            />
          </div>

          <ConsentCheckboxes
            privacyAccepted={ptPrivacy}
            setPrivacyAccepted={setPtPrivacy}
            showMarketing={false}
          />

          <Button type="submit" disabled={submitting} size="lg">
            {submitting ? "SENDING..." : "SEND ENQUIRY"}
          </Button>
        </form>
      )}
    </div>
  );
}

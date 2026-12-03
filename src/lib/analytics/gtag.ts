"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | "view_experience"
  | "submit_rsvp"
  | "waitlist_signup"
  | "artist_app_submit"
  | "partnership_enquiry_submit"
  | "gallery_lightbox_open";

export function trackAnalyticsEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("event", eventName, params);
}

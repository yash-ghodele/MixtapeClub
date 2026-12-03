import { z } from "zod";

const httpsUrlSchema = z
  .string()
  .trim()
  .url("Enter a valid URL")
  .refine(
    (val) => val.startsWith("https://") || val.startsWith("http://"),
    "URL must start with https:// or http://"
  );

export const CURRENT_POLICY_VERSION =
  process.env.POLICY_VERSION || "v1.0-2026-12";

export const rsvpSchema = z.object({
  eventId: z.string().trim().min(1, "Event is required").max(120),
  name: z.string().trim().min(2, "Full name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").toLowerCase(),
  phone: z
    .string()
    .trim()
    .max(20)
    .optional()
    .or(z.literal("")),
  guestCount: z.number().int().min(1).max(2).default(1),
  privacyAccepted: z
    .boolean()
    .refine((v) => v === true, "Please accept the Privacy Policy & Terms"),
  emailMarketingConsent: z.boolean().default(false),
  whatsappMarketingConsent: z.boolean().default(false),
  turnstileToken: z.string().optional(),
});

export const waitlistSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").toLowerCase(),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  city: z
    .string()
    .trim()
    .min(2, "City is required")
    .max(80)
    .default("Chhatrapati Sambhajinagar"),
  genrePreferences: z.array(z.string().trim().max(40)).max(8).default([]),
  privacyAccepted: z
    .boolean()
    .refine((v) => v === true, "Please accept the Privacy Policy"),
  emailMarketingConsent: z.boolean().default(false),
  whatsappMarketingConsent: z.boolean().default(false),
  turnstileToken: z.string().optional(),
});

export const artistApplicationSchema = z.object({
  artistName: z
    .string()
    .trim()
    .min(2, "Artist or stage name is required")
    .max(100),
  contactName: z.string().trim().min(2, "Contact name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").toLowerCase(),
  phone: z.string().trim().min(8, "Phone / WhatsApp number is required").max(20),
  city: z.string().trim().min(2, "City is required").max(80),
  genres: z.array(z.string().trim().min(1).max(40)).min(1, "Select at least one genre").max(6),
  bio: z.string().trim().min(20, "Tell us a little more about your sound").max(1200),
  performanceLinks: z
    .array(httpsUrlSchema)
    .min(1, "Provide at least one link to your music or live video")
    .max(5),
  pastExperience: z.string().trim().max(1000).default(""),
  mediaUsageConsent: z
    .boolean()
    .refine(
      (v) => v === true,
      "Please confirm permission for MIXTAPE CLUB® to review your submitted links"
    ),
  privacyAccepted: z
    .boolean()
    .refine((v) => v === true, "Please accept the Privacy Policy & Terms"),
  emailMarketingConsent: z.boolean().default(false),
  whatsappMarketingConsent: z.boolean().default(false),
  turnstileToken: z.string().optional(),
});

export const partnershipSchema = z.object({
  type: z.enum([
    "sponsor",
    "venue",
    "production",
    "creative_collab",
    "event_booking",
    "general",
  ]),
  organizationName: z.string().trim().max(120).optional().or(z.literal("")),
  contactName: z.string().trim().min(2, "Your name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").toLowerCase(),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  budgetOrScale: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().min(15, "Please share a brief overview").max(2000),
  privacyAccepted: z
    .boolean()
    .refine((v) => v === true, "Please accept the Privacy Policy"),
  turnstileToken: z.string().optional(),
});

export const unsubscribeSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").toLowerCase(),
  optOutEmail: z.boolean().default(true),
  optOutWhatsapp: z.boolean().default(true),
});

export type RsvpInput = z.infer<typeof rsvpSchema>;
export type WaitlistInput = z.infer<typeof waitlistSchema>;
export type ArtistApplicationInput = z.infer<typeof artistApplicationSchema>;
export type PartnershipInput = z.infer<typeof partnershipSchema>;
export type UnsubscribeInput = z.infer<typeof unsubscribeSchema>;

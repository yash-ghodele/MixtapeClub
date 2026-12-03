export type AdminRole = "admin" | "editor" | "scanner";

export interface RsvpDoc {
  id: string;
  eventId: string;
  rsvpCode: string;
  name: string;
  email: string;
  phone?: string;
  guestCount: number;
  status: "confirmed" | "cancelled" | "checked_in";
  emailMarketingConsent: boolean;
  whatsappMarketingConsent: boolean;
  consentTimestamp: string;
  policyVersion: string;
  createdAt: string;
}

export interface ArtistApplicationDoc {
  id: string;
  artistName: string;
  contactName: string;
  email: string;
  phone: string;
  city: string;
  genres: string[];
  bio: string;
  performanceLinks: string[];
  pastExperience: string;
  mediaUsageConsent: boolean;
  emailMarketingConsent: boolean;
  whatsappMarketingConsent: boolean;
  consentTimestamp: string;
  policyVersion: string;
  status: "pending" | "shortlisted" | "approved" | "rejected";
  reviewNotes?: string;
  reviewedBy?: string;
  promotedArtistId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClubMemberDoc {
  id: string;
  name: string;
  email: string;
  phone?: string;
  city: string;
  genrePreferences: string[];
  emailMarketingConsent: boolean;
  whatsappMarketingConsent: boolean;
  consentTimestamp: string;
  policyVersion: string;
  unsubscribedAt?: string;
  source: "waitlist_form" | "club_pass_form" | "event_rsvp";
  status: "active" | "unsubscribed" | "deletion_requested";
  createdAt: string;
}

export interface PartnershipEnquiryDoc {
  id: string;
  type:
    | "sponsor"
    | "venue"
    | "production"
    | "creative_collab"
    | "event_booking"
    | "general";
  organizationName?: string;
  contactName: string;
  email: string;
  phone?: string;
  budgetOrScale?: string;
  message: string;
  privacyAccepted: boolean;
  consentTimestamp: string;
  policyVersion: string;
  status: "new" | "contacted" | "in_discussion" | "closed";
  internalNotes?: string;
  createdAt: string;
}

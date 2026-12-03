export type PublicationStatus = "draft" | "published" | "archived";

export type BookingStatus =
  | "coming_soon"
  | "rsvp_open"
  | "tickets_live"
  | "sold_out"
  | "past";

export type EventCategory =
  | "gig"
  | "acoustic"
  | "festival"
  | "themed_night"
  | "open_mic"
  | "jam";

export interface EventVenue {
  name: string;
  address: string;
  city: string;
  mapUrl?: string;
}

export interface EventRecap {
  aftermovieUrl?: string;
  playlistUrl?: string;
  summary?: string;
}

export interface EventDoc {
  id: string;
  slug: string;
  title: string;
  tagline?: string;
  category: EventCategory;
  publicationStatus: PublicationStatus;
  bookingStatus: BookingStatus;
  featuredOnHome: boolean;
  posterUrl: string;
  bannerUrl?: string;
  startDate: string; // ISO string for SSR/client serialization
  endDate?: string;
  doorsOpenTime?: string;
  venue: EventVenue;
  description: string;
  lineupArtistIds: string[];
  externalTicketUrl?: string;
  ticketingMode: "none" | "rsvp" | "razorpay";
  rsvpCapacity?: number;
  rsvpCount: number;
  recap?: EventRecap;
  createdAt: string;
  updatedAt: string;
}

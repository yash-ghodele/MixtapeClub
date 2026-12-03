export interface ArtistSocials {
  instagram?: string;
  spotify?: string;
  youtube?: string;
  soundcloud?: string;
}

export interface ArtistDoc {
  id: string;
  slug: string;
  name: string;
  genres: string[];
  city: string;
  portraitUrl: string;
  bio: string;
  shortBio: string;
  /** Guardrail: true ONLY if the artist has formally joined the collective */
  isOfficialMember: boolean;
  isFeaturedSpotlight: boolean;
  socials: ArtistSocials;
  featuredTrackOrVideoUrl?: string;
  eventIds: string[];
  publicationStatus: "draft" | "published";
  createdAt: string;
  updatedAt: string;
}

export type GalleryCategory = "live" | "crowd" | "backstage" | "portraits";

export type LicenseScope =
  | "owned"
  | "artist_permitted"
  | "photographer_licensed";

export interface GalleryMediaDoc {
  id: string;
  type: "image" | "video";
  url: string;
  thumbnailUrl?: string;
  width: number;
  height: number;
  category: GalleryCategory;
  caption?: string;
  photographerCredit?: string;
  rightsCleared: boolean;
  licenseScope: LicenseScope;
  rightsNotes?: string;
  eventId?: string;
  eventTitle?: string;
  eventSlug?: string;
  featuredOnHome: boolean;
  published: boolean;
  sortOrder: number;
  createdAt: string;
}

export interface SiteSettingsDoc {
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  heroHeadlineAccent: string;
  heroSubcopy: string;
  heroMediaUrl: string;
  announcementActive: boolean;
  announcementText: string;
  announcementHref: string;
  instagramUrl: string;
  instagramHandle: string;
  youtubeUrl: string;
  contactEmail: string;
}

export interface AuditLogDoc {
  id: string;
  actorUid: string;
  actorEmail: string;
  actorRole: "admin" | "editor" | "scanner";
  action: string;
  targetCollection: string;
  targetId: string;
  summary: string;
  createdAt: string;
}

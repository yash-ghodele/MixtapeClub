"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { StorageUploadButton } from "@/components/admin/StorageUploadButton";
import { Button } from "@/components/ui/Button";
import { adminFetch } from "@/lib/firebase/admin-fetch";
import type { GalleryCategory, GalleryMediaDoc, LicenseScope } from "@/types/content";

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryMediaDoc[]>([]);
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState<GalleryCategory>("live");
  const [caption, setCaption] = useState("");
  const [photographerCredit, setPhotographerCredit] = useState(
    "MIXTAPE CLUB Archive"
  );
  const [licenseScope, setLicenseScope] = useState<LicenseScope>("owned");
  const [rightsCleared, setRightsCleared] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadGallery() {
    const res = await adminFetch<{ items: GalleryMediaDoc[] }>("/api/admin/gallery");
    if (res.error) setError(res.error);
    if (res.data?.items) setItems(res.data.items);
  }

  useEffect(() => {
    let active = true;
    adminFetch<{ items: GalleryMediaDoc[] }>("/api/admin/gallery").then((res) => {
      if (!active) return;
      if (res.error) setError(res.error);
      if (res.data?.items) setItems(res.data.items);
    });
    return () => {
      active = false;
    };
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await adminFetch("/api/admin/gallery", {
      method: "POST",
      body: JSON.stringify({
        url,
        category,
        caption,
        photographerCredit,
        licenseScope,
        rightsCleared,
        published: rightsCleared,
        featuredOnHome: true,
      }),
    });
    if (res.error) {
      setError(res.error);
      return;
    }
    setUrl("");
    setCaption("");
    await loadGallery();
  }

  async function patchMedia(
    id: string,
    patch: Partial<Pick<GalleryMediaDoc, "published" | "rightsCleared" | "featuredOnHome">>
  ) {
    await adminFetch("/api/admin/gallery", {
      method: "PATCH",
      body: JSON.stringify({ id, ...patch }),
    });
    await loadGallery();
  }

  const inputClass =
    "mt-1 w-full rounded-[2px] border border-[#343B3F] bg-[#343B3F] px-3 py-2 text-base text-[#FFF7EE] focus:border-[#F6C83B] focus:outline-none sm:text-sm";

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F6C83B]">
          CMS / THE MIXTAPE ARCHIVE
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold uppercase text-[#FFF7EE]">
          GALLERY &amp; CONTENT RIGHTS
        </h1>
      </div>

      {error && (
        <div className="rounded-[2px] border border-[#EF4444]/40 bg-[#EF4444]/10 p-3 text-sm text-[#FCA5A5]">
          {error}
        </div>
      )}

      <form
        onSubmit={handleAdd}
        className="space-y-4 rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-6"
      >
        <h2 className="font-display text-lg font-bold uppercase text-[#FFF7EE]">
          ADD ARCHIVE MEDIA
        </h2>
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-0 flex-1 sm:min-w-[240px]">
            <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
              Image URL *
            </label>
            <input
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className={inputClass}
            />
          </div>
          <StorageUploadButton folder="gallery" onUploaded={setUrl} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as GalleryCategory)}
              className={inputClass}
            >
              <option value="live">Live</option>
              <option value="crowd">Crowd</option>
              <option value="backstage">Backstage</option>
              <option value="portraits">Portraits</option>
            </select>
          </div>
          <div>
            <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
              Photographer Credit
            </label>
            <input
              value={photographerCredit}
              onChange={(e) => setPhotographerCredit(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
              Rights License
            </label>
            <select
              value={licenseScope}
              onChange={(e) => setLicenseScope(e.target.value as LicenseScope)}
              className={inputClass}
            >
              <option value="owned">Owned by Collective</option>
              <option value="artist_permitted">Artist Permitted</option>
              <option value="photographer_licensed">Photographer Licensed</option>
            </select>
          </div>
        </div>

        <div>
          <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
            Caption
          </label>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className={inputClass}
          />
        </div>

        <label className="flex items-center gap-2 font-mono text-xs text-[#FFF7EE] cursor-pointer">
          <input
            type="checkbox"
            checked={rightsCleared}
            onChange={(e) => setRightsCleared(e.target.checked)}
            className="accent-[#F6C83B]"
          />
          <span>Usage rights verified (`rightsCleared = true`)</span>
        </label>

        <Button type="submit">ADD TO ARCHIVE</Button>
      </form>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-[4px] border border-[#343B3F] bg-[#1C2124]"
          >
            <div className="relative aspect-[4/3] bg-[#15191A]">
              <Image
                src={item.url}
                alt={item.caption || "Archive"}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-3 p-4">
              <p className="font-mono text-[11px] uppercase text-[#F6C83B]">
                {item.category} · {item.licenseScope}
              </p>
              <p className="line-clamp-2 text-xs text-[#FFF7EE]">
                {item.caption || "No caption"}
              </p>
              <div className="flex flex-wrap gap-3 font-mono text-[11px]">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.rightsCleared}
                    onChange={(e) =>
                      patchMedia(item.id, { rightsCleared: e.target.checked })
                    }
                    className="accent-[#F6C83B]"
                  />
                  <span>Rights Cleared</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.published}
                    onChange={(e) =>
                      patchMedia(item.id, { published: e.target.checked })
                    }
                    className="accent-[#F6C83B]"
                  />
                  <span>Published</span>
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

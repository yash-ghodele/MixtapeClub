"use client";

import { useEffect, useState } from "react";
import { StorageUploadButton } from "@/components/admin/StorageUploadButton";
import { Button } from "@/components/ui/Button";
import { adminFetch } from "@/lib/firebase/admin-fetch";
import type { ArtistDoc } from "@/types/artist";

export default function AdminArtistsPage() {
  const [artists, setArtists] = useState<ArtistDoc[]>([]);
  const [name, setName] = useState("");
  const [genres, setGenres] = useState("Indie, Acoustic");
  const [city, setCity] = useState("Chhatrapati Sambhajinagar");
  const [portraitUrl, setPortraitUrl] = useState("/images/diwali-jam/guitar-live.webp");
  const [shortBio, setShortBio] = useState("");
  const [bio, setBio] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function loadArtists() {
    const res = await adminFetch<{ artists: ArtistDoc[] }>("/api/admin/artists");
    if (res.error) setError(res.error);
    if (res.data?.artists) setArtists(res.data.artists);
  }

  useEffect(() => {
    let active = true;
    adminFetch<{ artists: ArtistDoc[] }>("/api/admin/artists").then((res) => {
      if (!active) return;
      if (res.error) setError(res.error);
      if (res.data?.artists) setArtists(res.data.artists);
    });
    return () => {
      active = false;
    };
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const res = await adminFetch("/api/admin/artists", {
      method: "POST",
      body: JSON.stringify({
        slug,
        name: name.toUpperCase(),
        genres: genres.split(",").map((s) => s.trim()).filter(Boolean),
        city,
        portraitUrl,
        shortBio,
        bio,
        isOfficialMember: false,
        isFeaturedSpotlight: true,
        publicationStatus: "published",
      }),
    });
    if (res.error) {
      setError(res.error);
      return;
    }
    setName("");
    setShortBio("");
    setBio("");
    await loadArtists();
  }

  async function patchArtist(
    id: string,
    patch: Partial<
      Pick<ArtistDoc, "publicationStatus" | "isOfficialMember" | "isFeaturedSpotlight">
    >
  ) {
    await adminFetch("/api/admin/artists", {
      method: "PATCH",
      body: JSON.stringify({ id, ...patch }),
    });
    await loadArtists();
  }

  const inputClass =
    "mt-1 w-full rounded-[2px] border border-[#3A3A3A] bg-[#292929] px-3 py-2 text-sm text-[#F1EEE7] focus:border-[#F15B36] focus:outline-none";

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
          CMS / THE PEOPLE
        </p>
        <h1 className="mt-1 font-heading text-3xl font-bold uppercase text-[#F1EEE7]">
          ARTIST PROFILES
        </h1>
      </div>

      {error && (
        <div className="rounded-[2px] border border-[#EF4444]/40 bg-[#EF4444]/10 p-3 text-sm text-[#FCA5A5]">
          {error}
        </div>
      )}

      <form
        onSubmit={handleCreate}
        className="space-y-4 rounded-[4px] border border-[#292929] bg-[#171717] p-6"
      >
        <h2 className="font-heading text-lg font-bold uppercase text-[#F1EEE7]">
          ADD ARTIST
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="font-mono text-[11px] uppercase text-[#8C8982]">
              Artist Name *
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="font-mono text-[11px] uppercase text-[#8C8982]">
              Genres (comma separated) *
            </label>
            <input
              required
              value={genres}
              onChange={(e) => setGenres(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="font-mono text-[11px] uppercase text-[#8C8982]">
              City *
            </label>
            <input
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[240px]">
            <label className="font-mono text-[11px] uppercase text-[#8C8982]">
              Portrait URL *
            </label>
            <input
              required
              value={portraitUrl}
              onChange={(e) => setPortraitUrl(e.target.value)}
              className={inputClass}
            />
          </div>
          <StorageUploadButton
            folder="artists"
            onUploaded={(url) => setPortraitUrl(url)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="font-mono text-[11px] uppercase text-[#8C8982]">
              Short Bio (card) *
            </label>
            <input
              required
              value={shortBio}
              onChange={(e) => setShortBio(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="font-mono text-[11px] uppercase text-[#8C8982]">
              Full Bio *
            </label>
            <input
              required
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <Button type="submit">ADD ARTIST</Button>
      </form>

      <div className="space-y-3">
        {artists.map((a) => (
          <div
            key={a.id}
            className="flex flex-col justify-between gap-4 rounded-[4px] border border-[#292929] bg-[#171717] p-5 md:flex-row md:items-center"
          >
            <div>
              <p className="font-mono text-[11px] uppercase text-[#F15B36]">
                {a.publicationStatus} · {a.genres.join(", ")}
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold text-[#F1EEE7]">
                {a.name}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={a.isOfficialMember}
                  onChange={(e) =>
                    patchArtist(a.id, { isOfficialMember: e.target.checked })
                  }
                  className="accent-[#F15B36]"
                />
                <span>Official Member</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={a.isFeaturedSpotlight}
                  onChange={(e) =>
                    patchArtist(a.id, { isFeaturedSpotlight: e.target.checked })
                  }
                  className="accent-[#F15B36]"
                />
                <span>Spotlight</span>
              </label>

              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() =>
                  patchArtist(a.id, {
                    publicationStatus:
                      a.publicationStatus === "published" ? "draft" : "published",
                  })
                }
              >
                {a.publicationStatus === "published" ? "UNPUBLISH" : "PUBLISH"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

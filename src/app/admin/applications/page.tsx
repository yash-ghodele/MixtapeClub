"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { adminFetch } from "@/lib/firebase/admin-fetch";
import type { ArtistApplicationDoc } from "@/types/forms";

export default function AdminApplicationsPage() {
  const [apps, setApps] = useState<ArtistApplicationDoc[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function loadApps() {
    const res = await adminFetch<{ applications: ArtistApplicationDoc[] }>(
      "/api/admin/applications"
    );
    if (res.error) setError(res.error);
    if (res.data?.applications) setApps(res.data.applications);
  }

  useEffect(() => {
    let active = true;
    adminFetch<{ applications: ArtistApplicationDoc[] }>(
      "/api/admin/applications"
    ).then((res) => {
      if (!active) return;
      if (res.error) setError(res.error);
      if (res.data?.applications) setApps(res.data.applications);
    });
    return () => {
      active = false;
    };
  }, []);

  async function handleUpdate(
    id: string,
    payload: {
      status?: ArtistApplicationDoc["status"];
      promoteToDraftArtist?: boolean;
    }
  ) {
    await adminFetch("/api/admin/applications", {
      method: "PATCH",
      body: JSON.stringify({ id, ...payload }),
    });
    await loadApps();
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F6C83B]">
          CMS / CURATION
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold uppercase text-[#FFF7EE]">
          ARTIST APPLICATIONS
        </h1>
      </div>

      {error && (
        <div className="rounded-[2px] border border-[#EF4444]/40 bg-[#EF4444]/10 p-3 text-sm text-[#FCA5A5]">
          {error}
        </div>
      )}

      <div className="space-y-4">
        {apps.length === 0 ? (
          <p className="font-sans text-sm text-[#A3A9AD]">
            No artist submissions yet.
          </p>
        ) : (
          apps.map((app) => (
            <div
              key={app.id}
              className="space-y-3 rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase text-[#F6C83B]">
                    {app.status} · {app.genres?.join(", ")} · {app.city}
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#FFF7EE]">
                    {app.artistName}
                  </h2>
                  <p className="font-mono text-xs text-[#A3A9AD]">
                    {app.contactName} · {app.email} · {app.phone}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={app.status}
                    onChange={(e) =>
                      handleUpdate(app.id, {
                        status: e.target.value as ArtistApplicationDoc["status"],
                      })
                    }
                    className="rounded-[2px] border border-[#343B3F] bg-[#343B3F] px-3 py-1.5 font-mono text-xs text-[#FFF7EE]"
                  >
                    <option value="pending">Pending</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>

                  {!app.promotedArtistId ? (
                    <Button
                      type="button"
                      size="sm"
                      onClick={() =>
                        handleUpdate(app.id, {
                          status: "approved",
                          promoteToDraftArtist: true,
                        })
                      }
                    >
                      PROMOTE TO DRAFT ARTIST
                    </Button>
                  ) : (
                    <span className="rounded-[2px] bg-[#F6C83B]/15 px-2.5 py-1 font-mono text-[11px] text-[#F6C83B]">
                      DRAFT ARTIST: {app.promotedArtistId}
                    </span>
                  )}
                </div>
              </div>

              <p className="font-sans text-sm text-[#FFF7EE]/85">{app.bio}</p>

              <div className="flex flex-wrap gap-3 font-mono text-xs">
                {app.performanceLinks?.map((link) => (
                  <a
                    key={link}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F6C83B] underline"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

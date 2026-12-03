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
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
          CMS / CURATION
        </p>
        <h1 className="mt-1 font-heading text-3xl font-bold uppercase text-[#F1EEE7]">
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
          <p className="font-sans text-sm text-[#8C8982]">
            No artist submissions yet.
          </p>
        ) : (
          apps.map((app) => (
            <div
              key={app.id}
              className="space-y-3 rounded-[4px] border border-[#292929] bg-[#171717] p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase text-[#F15B36]">
                    {app.status} · {app.genres?.join(", ")} · {app.city}
                  </span>
                  <h2 className="mt-1 font-heading text-2xl font-bold text-[#F1EEE7]">
                    {app.artistName}
                  </h2>
                  <p className="font-mono text-xs text-[#8C8982]">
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
                    className="rounded-[2px] border border-[#3A3A3A] bg-[#292929] px-3 py-1.5 font-mono text-xs text-[#F1EEE7]"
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
                    <span className="rounded-[2px] bg-[#D6EF69]/15 px-2.5 py-1 font-mono text-[11px] text-[#D6EF69]">
                      DRAFT ARTIST: {app.promotedArtistId}
                    </span>
                  )}
                </div>
              </div>

              <p className="font-sans text-sm text-[#F1EEE7]/85">{app.bio}</p>

              <div className="flex flex-wrap gap-3 font-mono text-xs">
                {app.performanceLinks?.map((link) => (
                  <a
                    key={link}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F15B36] underline"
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

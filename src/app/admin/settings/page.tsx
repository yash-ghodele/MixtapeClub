"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { adminFetch } from "@/lib/firebase/admin-fetch";
import type { AuditLogDoc, SiteSettingsDoc } from "@/types/content";
import type { PartnershipEnquiryDoc } from "@/types/forms";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettingsDoc | null>(null);
  const [partnerships, setPartnerships] = useState<PartnershipEnquiryDoc[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogDoc[]>([]);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadAll() {
    const res = await adminFetch<{
      settings: SiteSettingsDoc;
      partnerships: PartnershipEnquiryDoc[];
      auditLogs: AuditLogDoc[];
    }>("/api/admin/settings");

    if (res.error) setError(res.error);
    if (res.data) {
      setSettings(res.data.settings);
      setPartnerships(res.data.partnerships);
      setAuditLogs(res.data.auditLogs);
    }
  }

  useEffect(() => {
    let active = true;
    adminFetch<{
      settings: SiteSettingsDoc;
      partnerships: PartnershipEnquiryDoc[];
      auditLogs: AuditLogDoc[];
    }>("/api/admin/settings").then((res) => {
      if (!active) return;
      if (res.error) setError(res.error);
      if (res.data) {
        setSettings(res.data.settings);
        setPartnerships(res.data.partnerships);
        setAuditLogs(res.data.auditLogs);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSaved(false);
    const res = await adminFetch("/api/admin/settings", {
      method: "PATCH",
      body: JSON.stringify({ settings }),
    });
    if (res.error) {
      setError(res.error);
      return;
    }
    setSaved(true);
    await loadAll();
  }

  async function updatePartnerStatus(
    partnershipId: string,
    partnershipStatus: PartnershipEnquiryDoc["status"]
  ) {
    await adminFetch("/api/admin/settings", {
      method: "PATCH",
      body: JSON.stringify({ partnershipId, partnershipStatus }),
    });
    await loadAll();
  }

  const inputClass =
    "mt-1 w-full rounded-[2px] border border-[#343B3F] bg-[#343B3F] px-3 py-2 text-sm text-[#FFF7EE] focus:border-[#F6C83B] focus:outline-none";

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F6C83B]">
          ADMIN / GOVERNANCE
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold uppercase text-[#FFF7EE]">
          PARTNERSHIPS, SETTINGS &amp; AUDIT LOGS
        </h1>
      </div>

      {error && (
        <div className="rounded-[2px] border border-[#EF4444]/40 bg-[#EF4444]/10 p-3 text-sm text-[#FCA5A5]">
          {error}
        </div>
      )}

      {settings && (
        <form
          onSubmit={saveSettings}
          className="space-y-4 rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-6"
        >
          <h2 className="font-display text-lg font-bold uppercase text-[#FFF7EE]">
            SITE CONFIGURATION
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
                Announcement Text
              </label>
              <input
                value={settings.announcementText}
                onChange={(e) =>
                  setSettings({ ...settings, announcementText: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
                Hero Media URL
              </label>
              <input
                value={settings.heroMediaUrl}
                onChange={(e) =>
                  setSettings({ ...settings, heroMediaUrl: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>
          <label className="flex items-center gap-2 font-mono text-xs text-[#FFF7EE] cursor-pointer">
            <input
              type="checkbox"
              checked={settings.announcementActive}
              onChange={(e) =>
                setSettings({ ...settings, announcementActive: e.target.checked })
              }
              className="accent-[#F6C83B]"
            />
            <span>Show Announcement Strip</span>
          </label>
          <div className="flex items-center gap-4">
            <Button type="submit">SAVE SETTINGS</Button>
            {saved && (
              <span className="font-mono text-xs text-[#22C55E]">SAVED!</span>
            )}
          </div>
        </form>
      )}

      <div className="rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-6">
        <h2 className="font-display text-lg font-bold uppercase text-[#FFF7EE]">
          PARTNERSHIP &amp; BOOKING ENQUIRIES
        </h2>
        <div className="mt-4 space-y-3">
          {partnerships.length === 0 ? (
            <p className="text-sm text-[#A3A9AD]">No enquiries yet.</p>
          ) : (
            partnerships.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between gap-3 border-b border-[#343B3F] pb-3 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase text-[#F6C83B]">
                    {p.type} · {p.organizationName || "Independent"}
                  </p>
                  <p className="font-sans text-sm text-[#FFF7EE]">
                    {p.contactName} ({p.email}) — {p.message}
                  </p>
                </div>
                <select
                  value={p.status}
                  onChange={(e) =>
                    updatePartnerStatus(
                      p.id,
                      e.target.value as PartnershipEnquiryDoc["status"]
                    )
                  }
                  className="rounded-[2px] border border-[#343B3F] bg-[#343B3F] px-2.5 py-1.5 font-mono text-xs text-[#FFF7EE]"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="in_discussion">In Discussion</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-6">
        <h2 className="font-display text-lg font-bold uppercase text-[#FFF7EE]">
          IMMUTABLE AUDIT LOGS
        </h2>
        <div className="mt-4 divide-y divide-[#343B3F]">
          {auditLogs.map((log) => (
            <div key={log.id} className="py-2.5 text-xs">
              <span className="font-mono text-[#F6C83B]">{log.action}</span>{" "}
              <span className="text-[#A3A9AD]">by {log.actorEmail} —</span>{" "}
              <span className="text-[#FFF7EE]">{log.summary}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

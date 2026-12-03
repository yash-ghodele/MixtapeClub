"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/firebase/admin-fetch";

interface OverviewData {
  kpis: {
    totalEvents: number;
    totalRsvps: number;
    pendingApplications: number;
    activeSubscribers: number;
    newPartnerships: number;
  };
  recentLogs: Array<{
    id: string;
    actorEmail: string;
    action: string;
    summary: string;
    createdAt: string | null;
  }>;
}

export default function AdminOverviewPage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    adminFetch<OverviewData>("/api/admin/overview").then((res) => {
      if (res.error) setError(res.error);
      if (res.data) setData(res.data);
    });
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
          DASHBOARD / OVERVIEW
        </p>
        <h1 className="mt-1 font-heading text-3xl font-bold uppercase text-[#F1EEE7]">
          COLLECTIVE PULSE
        </h1>
      </div>

      {error && (
        <div className="rounded-[2px] border border-[#EF4444]/40 bg-[#EF4444]/10 p-4 text-sm text-[#FCA5A5]">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: "Published & Draft Events", val: data?.kpis.totalEvents ?? "—" },
          { label: "Total Event RSVPs", val: data?.kpis.totalRsvps ?? "—" },
          { label: "Pending Artist Apps", val: data?.kpis.pendingApplications ?? "—" },
          { label: "Active Waitlist", val: data?.kpis.activeSubscribers ?? "—" },
          { label: "New Partner Leads", val: data?.kpis.newPartnerships ?? "—" },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-[4px] border border-[#292929] bg-[#171717] p-5"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8C8982]">
              {card.label}
            </p>
            <p className="mt-3 font-display text-4xl text-[#F1EEE7]">
              {card.val}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-[4px] border border-[#292929] bg-[#171717] p-6">
        <h2 className="font-heading text-lg font-bold uppercase text-[#F1EEE7]">
          RECENT AUDIT ACTIVITY
        </h2>
        <div className="mt-4 divide-y divide-[#292929]">
          {!data?.recentLogs.length ? (
            <p className="py-4 font-sans text-sm text-[#8C8982]">
              No admin activity logged yet.
            </p>
          ) : (
            data.recentLogs.map((log) => (
              <div
                key={log.id}
                className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-mono text-xs text-[#F15B36]">
                    {log.action}
                  </span>
                  <p className="font-sans text-sm text-[#F1EEE7]">{log.summary}</p>
                </div>
                <span className="font-mono text-[11px] text-[#8C8982]">
                  {log.actorEmail}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

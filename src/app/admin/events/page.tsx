"use client";

import { Download } from "lucide-react";
import { useEffect, useState } from "react";
import { StorageUploadButton } from "@/components/admin/StorageUploadButton";
import { Button } from "@/components/ui/Button";
import { adminFetch } from "@/lib/firebase/admin-fetch";
import type { EventDoc } from "@/types/event";

export default function AdminEventsPage() {
  const [events, setEvents] = useState<EventDoc[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [posterUrl, setPosterUrl] = useState("/images/event-unplugged.webp");
  const [startDate, setStartDate] = useState("2026-12-28T19:00");
  const [venueName, setVenueName] = useState("");
  const [venueAddress, setVenueAddress] = useState("");
  const [venueCity, setVenueCity] = useState("Chhatrapati Sambhajinagar");
  const [rsvpCapacity, setRsvpCapacity] = useState(80);
  const [description, setDescription] = useState("");

  async function loadEvents() {
    const res = await adminFetch<{ events: EventDoc[] }>("/api/admin/events");
    if (res.error) setError(res.error);
    if (res.data?.events) setEvents(res.data.events);
  }

  useEffect(() => {
    let active = true;
    adminFetch<{ events: EventDoc[] }>("/api/admin/events").then((res) => {
      if (!active) return;
      if (res.error) setError(res.error);
      if (res.data?.events) setEvents(res.data.events);
    });
    return () => {
      active = false;
    };
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await adminFetch("/api/admin/events", {
      method: "POST",
      body: JSON.stringify({
        title,
        slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        category: "acoustic",
        publicationStatus: "published",
        bookingStatus: "rsvp_open",
        featuredOnHome: true,
        posterUrl,
        startDate,
        venueName,
        venueAddress,
        venueCity,
        description,
        ticketingMode: "rsvp",
        rsvpCapacity,
      }),
    });
    if (res.error) {
      setError(res.error);
      return;
    }
    setTitle("");
    setSlug("");
    setDescription("");
    await loadEvents();
  }

  async function updateStatus(
    id: string,
    patch: {
      publicationStatus?: EventDoc["publicationStatus"];
      bookingStatus?: EventDoc["bookingStatus"];
    }
  ) {
    await adminFetch("/api/admin/events", {
      method: "PATCH",
      body: JSON.stringify({ id, ...patch }),
    });
    await loadEvents();
  }

  async function downloadRsvpCsv(eventId: string) {
    const res = await adminFetch<string>(
      `/api/admin/events/${eventId}/rsvps?format=csv`
    );
    if (!res.data) return;
    const blob = new Blob([res.data], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rsvps-${eventId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const inputClass =
    "mt-1 w-full rounded-[2px] border border-[#343B3F] bg-[#343B3F] px-3 py-2 text-base text-[#FFF7EE] focus:border-[#F6C83B] focus:outline-none sm:text-sm";

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F6C83B]">
          CMS / EXPERIENCES
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold uppercase text-[#FFF7EE]">
          EVENTS &amp; RSVPS
        </h1>
      </div>

      {error && (
        <div className="rounded-[2px] border border-[#EF4444]/40 bg-[#EF4444]/10 p-3 text-sm text-[#FCA5A5]">
          {error}
        </div>
      )}

      <form
        onSubmit={handleCreate}
        className="space-y-4 rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-6"
      >
        <h2 className="font-display text-lg font-bold uppercase text-[#FFF7EE]">
          PUBLISH NEW EXPERIENCE
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
              Title *
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
              Slug (optional)
            </label>
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="auto-generated"
              className={inputClass}
            />
          </div>
          <div>
            <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
              Date &amp; Time *
            </label>
            <input
              type="datetime-local"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
              Venue Name *
            </label>
            <input
              required
              value={venueName}
              onChange={(e) => setVenueName(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
              Venue Address *
            </label>
            <input
              required
              value={venueAddress}
              onChange={(e) => setVenueAddress(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
              City * / RSVP Cap
            </label>
            <div className="flex gap-2">
              <input
                required
                value={venueCity}
                onChange={(e) => setVenueCity(e.target.value)}
                className={inputClass}
              />
              <input
                type="number"
                value={rsvpCapacity}
                onChange={(e) => setRsvpCapacity(Number(e.target.value))}
                className={`${inputClass} w-24`}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-0 flex-1 sm:min-w-[240px]">
            <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
              Poster URL *
            </label>
            <input
              required
              value={posterUrl}
              onChange={(e) => setPosterUrl(e.target.value)}
              className={inputClass}
            />
          </div>
          <StorageUploadButton
            folder="events"
            onUploaded={(url) => setPosterUrl(url)}
          />
        </div>

        <div>
          <label className="font-mono text-[11px] uppercase text-[#A3A9AD]">
            Description *
          </label>
          <textarea
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={inputClass}
          />
        </div>

        <Button type="submit">CREATE &amp; PUBLISH</Button>
      </form>

      <div className="space-y-3">
        {events.map((ev) => (
          <div
            key={ev.id}
            className="flex flex-col justify-between gap-4 rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-5 md:flex-row md:items-center"
          >
            <div>
              <p className="font-mono text-[11px] uppercase text-[#F6C83B]">
                {ev.publicationStatus} · {ev.bookingStatus} · RSVPs: {ev.rsvpCount ?? 0}
                {ev.rsvpCapacity ? `/${ev.rsvpCapacity}` : ""}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#FFF7EE]">
                {ev.title}
              </h3>
              <p className="font-sans text-xs text-[#A3A9AD]">
                {ev.venue?.name}, {ev.venue?.city}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={ev.publicationStatus}
                onChange={(e) =>
                  updateStatus(ev.id, {
                    publicationStatus: e.target.value as EventDoc["publicationStatus"],
                  })
                }
                className="rounded-[2px] border border-[#343B3F] bg-[#343B3F] px-2.5 py-1.5 font-mono text-xs text-[#FFF7EE]"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>

              <select
                value={ev.bookingStatus}
                onChange={(e) =>
                  updateStatus(ev.id, {
                    bookingStatus: e.target.value as EventDoc["bookingStatus"],
                  })
                }
                className="rounded-[2px] border border-[#343B3F] bg-[#343B3F] px-2.5 py-1.5 font-mono text-xs text-[#FFF7EE]"
              >
                <option value="coming_soon">Coming Soon</option>
                <option value="rsvp_open">RSVP Open</option>
                <option value="sold_out">Sold Out</option>
                <option value="past">Past</option>
              </select>

              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => downloadRsvpCsv(ev.id)}
              >
                <Download className="h-3.5 w-3.5" />
                RSVPS CSV
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

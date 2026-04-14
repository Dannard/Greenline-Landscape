"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { services } from "@/data/site-data";
import type { BookingDraft } from "@/lib/booking-draft";

type Slot = { startIso: string; endIso: string; label: string };

interface BookingWidgetProps {
  draft: BookingDraft;
  onDraftChange: (patch: Partial<BookingDraft>) => void;
}

function splitSlotLabel(label: string) {
  const [dayPart, ...rest] = label.split(", ");
  return {
    day: dayPart ?? label,
    time: rest.join(", ") || label
  };
}

export function BookingWidget({ draft, onDraftChange }: BookingWidgetProps) {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [visibleSlots, setVisibleSlots] = useState(8);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  const selectedService = useMemo(() => {
    return services.find((service) => service.name === draft.serviceType)?.name ?? services[0].name;
  }, [draft.serviceType]);

  useEffect(() => {
    setVisibleSlots(8);
  }, [draft.timezone]);

  useEffect(() => {
    let active = true;

    async function loadSlots() {
      setSlotsLoading(true);
      try {
        const response = await fetch(
          `/api/availability?startDate=${encodeURIComponent(new Date().toISOString())}&timezone=${encodeURIComponent(draft.timezone)}&limit=24`
        );
        const payload = (await response.json()) as { slots?: Slot[] };
        if (!active) return;

        const loaded = (payload.slots ?? []).slice(0, 8);
        setSlots(payload.slots ?? []);

        if (!draft.selectedSlot && loaded[0]) {
          onDraftChange({ selectedSlot: loaded[0].startIso });
        }
      } finally {
        if (active) setSlotsLoading(false);
      }
    }

    loadSlots();
    return () => {
      active = false;
    };
  }, [draft.timezone, draft.selectedSlot, onDraftChange]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    if (!draft.selectedSlot || !draft.name || !draft.email) {
      setSubmitStatus("Please choose a slot and complete name + email.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("Submitting your booking...");

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: draft.mode,
          serviceType: draft.serviceType,
          propertyType: "Not specified",
          selectedSlot: draft.selectedSlot,
          budget: "Not specified",
          notes: "Submitted via quick-book widget",
          timezone: draft.timezone,
          contact: {
            name: draft.name,
            email: draft.email,
            phone: "",
            address: ""
          }
        })
      });

      const payload = (await response.json()) as {
        confirmationId?: string;
        calendarEventId?: string;
        status?: string;
        warning?: string;
        error?: string;
      };
      if (!response.ok) {
        setSubmitStatus("We couldn't complete your booking right now. Please try again.");
        return;
      }

      if (payload.status === "received_calendar_only") {
        setSubmitStatus("Your slot is reserved. We'll send your confirmation shortly.");
        return;
      }

      setSubmitStatus("Booking request received. We'll send confirmation shortly.");
    } catch {
      setSubmitStatus("We couldn't complete your booking right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="surface grid gap-6 p-5 md:grid-cols-[1.25fr_0.75fr] md:p-7">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="section-eyebrow">Quick Booking Widget</span>
          <span className="rounded-full border border-[color:var(--line)] bg-white px-2.5 py-1 text-[11px] text-[color:var(--muted)]">
            Live Availability
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onDraftChange({ mode: "consultation" })}
            className={`btn-secondary ${draft.mode === "consultation" ? "border-[color:var(--brand)] text-[color:var(--brand)]" : ""}`}
          >
            Consultation
          </button>
          <button
            type="button"
            onClick={() => onDraftChange({ mode: "quote" })}
            className={`btn-secondary ${draft.mode === "quote" ? "border-[color:var(--brand)] text-[color:var(--brand)]" : ""}`}
          >
            Quote Request
          </button>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">Service</label>
          <select
            className="input-shell"
            value={selectedService}
            onChange={(event) => onDraftChange({ serviceType: event.target.value })}
          >
            {services.map((service) => (
              <option key={service.slug} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">Available Slots</label>
          {slotsLoading ? (
            <p className="text-sm text-[color:var(--muted)]">Loading slots...</p>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              {slots.slice(0, visibleSlots).map((slot) => {
                const parts = splitSlotLabel(slot.label);
                const selected = draft.selectedSlot === slot.startIso;

                return (
                  <button
                    key={slot.startIso}
                    type="button"
                    onClick={() => onDraftChange({ selectedSlot: slot.startIso })}
                    className={`rounded-2xl border px-4 py-3 text-left transition ${
                      selected
                        ? "border-[color:var(--brand)] bg-[linear-gradient(145deg,#274a35,#3e6b4d)] text-sand shadow-[0_10px_18px_rgba(39,74,53,0.28)]"
                        : "border-[color:var(--line)] bg-[linear-gradient(145deg,#fffdf8,#f4efe4)] text-[color:var(--ink)] hover:-translate-y-0.5 hover:border-[color:var(--brand-2)] hover:shadow-[0_8px_16px_rgba(17,34,25,0.08)]"
                    }`}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-85">{parts.day}</p>
                    <p className="mt-1 text-base font-semibold">{parts.time}</p>
                    <p className="mt-2 text-xs opacity-80">{selected ? "Selected slot" : "Tap to select"}</p>
                  </button>
                );
              })}
            </div>
          )}
          {!slotsLoading && slots.length > visibleSlots ? (
            <button
              type="button"
              className="btn-secondary mt-3"
              onClick={() => setVisibleSlots((count) => Math.min(count + 8, slots.length))}
            >
              Show More Times
            </button>
          ) : null}
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-[color:var(--line)] bg-white/80 p-4">
        <h2 className="font-heading text-2xl tracking-tight">Reserve Your Slot</h2>
        <p className="text-sm text-[color:var(--muted)]">Share your details and we&apos;ll lock your selected slot.</p>
        <input
          className="input-shell"
          placeholder="Full name"
          value={draft.name}
          onChange={(event) => onDraftChange({ name: event.target.value })}
        />
        <input
          className="input-shell"
          type="email"
          placeholder="Email"
          value={draft.email}
          onChange={(event) => onDraftChange({ email: event.target.value })}
        />
        <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Book This Slot"}
        </button>
        {submitStatus ? <p className="text-sm text-[color:var(--muted)]">{submitStatus}</p> : null}
      </div>
    </form>
  );
}

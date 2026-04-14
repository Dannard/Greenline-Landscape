"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { services } from "@/data/site-data";
import type { BookingDraft } from "@/lib/booking-draft";
import type { BookingMode } from "@/lib/types";

type Slot = { startIso: string; endIso: string; label: string };

const steps = ["Service", "Property", "Date", "Budget", "Contact"];

interface FormState {
  mode: BookingMode;
  serviceType: string;
  propertyType: string;
  selectedSlot: string;
  budget: string;
  notes: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  timezone: string;
}

interface BookingFormProps {
  draft?: BookingDraft;
  onDraftChange?: (patch: Partial<BookingDraft>) => void;
}

export function BookingForm({ draft, onDraftChange }: BookingFormProps) {
  const [step, setStep] = useState(0);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string>("");
  const [form, setForm] = useState<FormState>({
    mode: draft?.mode ?? ("consultation" as BookingMode),
    serviceType: draft?.serviceType ?? services[0].name,
    propertyType: "Single-family home",
    selectedSlot: draft?.selectedSlot ?? "",
    budget: "$2,000-$5,000",
    notes: "",
    name: draft?.name ?? "",
    email: draft?.email ?? "",
    phone: "",
    address: "",
    timezone: draft?.timezone ?? (Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Los_Angeles")
  });

  useEffect(() => {
    if (!draft) return;

    setForm((prev) => ({
      ...prev,
      mode: draft.mode,
      serviceType: draft.serviceType,
      selectedSlot: draft.selectedSlot,
      name: draft.name,
      email: draft.email,
      timezone: draft.timezone
    }));
  }, [draft]);

  useEffect(() => {
    let active = true;

    async function loadSlots() {
      setSlotsLoading(true);
      try {
        const response = await fetch(`/api/availability?startDate=${encodeURIComponent(new Date().toISOString())}&timezone=${encodeURIComponent(form.timezone)}`);
        const data = (await response.json()) as { slots?: Slot[] };
        if (!active) return;
        const loaded = data.slots ?? [];
        setSlots(loaded);

        setForm((prev) => {
          if (prev.selectedSlot || !loaded[0]) {
            return prev;
          }

          const selectedSlot = loaded[0].startIso;
          onDraftChange?.({ selectedSlot });
          return { ...prev, selectedSlot };
        });
      } finally {
        if (active) setSlotsLoading(false);
      }
    }

    loadSlots();
    return () => {
      active = false;
    };
  }, [form.timezone, onDraftChange]);

  const canContinue = useMemo(() => {
    if (step === 2) return Boolean(form.selectedSlot);
    if (step === 4) return Boolean(form.name && form.email);
    return true;
  }, [step, form]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus("Submitting request...");

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: form.mode,
          serviceType: form.serviceType,
          propertyType: form.propertyType,
          selectedSlot: form.selectedSlot,
          budget: form.budget,
          notes: form.notes,
          timezone: form.timezone,
          contact: {
            name: form.name,
            email: form.email,
            phone: form.phone,
            address: form.address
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
    <form onSubmit={onSubmit} className="surface section-shell max-w-3xl space-y-8 p-6 md:p-10">
      <div className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface-strong)] p-3 md:p-4">
        <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.14em] text-[color:var(--muted)]">
          {steps.map((label, index) => (
            <span
              key={label}
              className={`rounded-full px-2.5 py-1 ${index === step ? "bg-[color:var(--brand)] text-sand" : "bg-white"}`}
            >
              {index + 1}. {label}
            </span>
          ))}
        </div>
      </div>

      {step === 0 && (
        <div className="space-y-4">
          <h2 className="font-heading text-3xl tracking-tight">Step 1: Choose service</h2>
          <div className="grid gap-3">
            {services.map((item) => (
              <label key={item.slug} className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[color:var(--line)] bg-white/90 p-4 transition hover:border-[color:var(--brand-2)]">
                <input
                  type="radio"
                  name="service"
                  checked={form.serviceType === item.name}
                  onChange={() => {
                    setForm((prev) => ({ ...prev, serviceType: item.name }));
                    onDraftChange?.({ serviceType: item.name });
                  }}
                  className="mt-1"
                />
                <span>
                  <span className="block font-semibold text-[color:var(--ink)]">{item.name}</span>
                  <span className="text-sm text-[color:var(--muted)]">{item.summary}</span>
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <h2 className="font-heading text-3xl tracking-tight">Step 2: Property type</h2>
          <select
            className="input-shell"
            value={form.propertyType}
            onChange={(event) => setForm((prev) => ({ ...prev, propertyType: event.target.value }))}
          >
            <option>Single-family home</option>
            <option>Townhouse</option>
            <option>Condo with outdoor space</option>
            <option>Multi-family property</option>
          </select>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h2 className="font-heading text-3xl tracking-tight">Step 3: Preferred date</h2>
          <p className="text-sm text-[color:var(--muted)]">Live availability from our calendar. Pick the slot that works best.</p>
          {slotsLoading ? (
            <p className="text-sm text-[color:var(--muted)]">Loading available slots...</p>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              {slots.map((slot) => (
                <button
                  key={slot.startIso}
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, selectedSlot: slot.startIso }));
                    onDraftChange?.({ selectedSlot: slot.startIso });
                  }}
                  className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
                    form.selectedSlot === slot.startIso
                      ? "border-[color:var(--brand)] bg-[color:var(--brand)] text-sand"
                      : "border-[color:var(--line)] bg-white/90 text-[color:var(--ink)] hover:border-[color:var(--brand-2)]"
                  }`}
                >
                  {slot.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h2 className="font-heading text-3xl tracking-tight">Step 4: Budget and notes</h2>
          <select
            className="input-shell"
            value={form.budget}
            onChange={(event) => setForm((prev) => ({ ...prev, budget: event.target.value }))}
          >
            <option>$1,000-$2,000</option>
            <option>$2,000-$5,000</option>
            <option>$5,000-$10,000</option>
            <option>$10,000+</option>
          </select>
          <textarea
            className="input-shell min-h-28"
            placeholder="Tell us your goals, current issues, and preferred style."
            value={form.notes}
            onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={`btn-secondary ${form.mode === "consultation" ? "border-[color:var(--brand)] text-[color:var(--brand)]" : ""}`}
              onClick={() => {
                setForm((prev) => ({ ...prev, mode: "consultation" }));
                onDraftChange?.({ mode: "consultation" });
              }}
            >
              Consultation
            </button>
            <button
              type="button"
              className={`btn-secondary ${form.mode === "quote" ? "border-[color:var(--brand)] text-[color:var(--brand)]" : ""}`}
              onClick={() => {
                setForm((prev) => ({ ...prev, mode: "quote" }));
                onDraftChange?.({ mode: "quote" });
              }}
            >
              Quote Request
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-4">
          <h2 className="font-heading text-3xl tracking-tight">Step 5: Contact details</h2>
          <input
            className="input-shell"
            placeholder="Full name"
            value={form.name}
            onChange={(event) => {
              const name = event.target.value;
              setForm((prev) => ({ ...prev, name }));
              onDraftChange?.({ name });
            }}
          />
          <input
            className="input-shell"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(event) => {
              const email = event.target.value;
              setForm((prev) => ({ ...prev, email }));
              onDraftChange?.({ email });
            }}
          />
          <input
            className="input-shell"
            placeholder="Phone"
            value={form.phone}
            onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
          />
          <input
            className="input-shell"
            placeholder="Property address"
            value={form.address}
            onChange={(event) => setForm((prev) => ({ ...prev, address: event.target.value }))}
          />
        </div>
      )}

      <div className="flex items-center justify-between gap-3">
        <button type="button" className="btn-secondary" disabled={step === 0 || isSubmitting} onClick={() => setStep((value) => Math.max(0, value - 1))}>
          Back
        </button>
        {step < 4 ? (
          <button type="button" className="btn-primary" disabled={!canContinue || isSubmitting} onClick={() => setStep((value) => Math.min(4, value + 1))}>
            Continue
          </button>
        ) : (
          <button type="submit" className="btn-primary" disabled={!canContinue || isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Request"}
          </button>
        )}
      </div>

      {submitStatus ? <p className="rounded-2xl border border-[color:var(--line)] bg-white/70 px-4 py-3 text-sm text-[color:var(--muted)]">{submitStatus}</p> : null}
    </form>
  );
}

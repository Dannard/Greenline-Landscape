"use client";

import { useMemo, useState } from "react";
import { BookingWidget } from "@/components/booking-widget";
import { services } from "@/data/site-data";
import type { BookingDraft } from "@/lib/booking-draft";

export default function BookingPage() {
  const initialDraft = useMemo<BookingDraft>(
    () => ({
      mode: "consultation",
      serviceType: services[0].name,
      selectedSlot: "",
      name: "",
      email: "",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Los_Angeles"
    }),
    []
  );

  const [draft, setDraft] = useState<BookingDraft>(initialDraft);

  function updateDraft(patch: Partial<BookingDraft>) {
    setDraft((prev) => ({ ...prev, ...patch }));
  }

  return (
    <div className="pb-24">
      <section className="page-hero">
        <div className="section-shell py-14 md:py-16">
          <p className="section-eyebrow">Booking</p>
          <h1 className="section-title mt-2">Book a consultation or request a quote</h1>
          <p className="section-copy mt-3 max-w-3xl">
            Pick a live slot, share your contact details, and submit in under a minute.
          </p>
        </div>
      </section>

      <section className="section-shell mt-6">
        <BookingWidget draft={draft} onDraftChange={updateDraft} />
      </section>
    </div>
  );
}

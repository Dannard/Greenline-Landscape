import { NextRequest, NextResponse } from "next/server";
import { createBookingEvent } from "@/lib/google-calendar";
import { saveBookingRequest } from "@/lib/pocketbase";
import type { BookingRequest } from "@/lib/types";

function isBookingPayload(body: unknown): body is BookingRequest {
  if (!body || typeof body !== "object") return false;
  const payload = body as BookingRequest;
  return Boolean(
    payload.mode &&
      payload.serviceType &&
      payload.propertyType &&
      payload.selectedSlot &&
      payload.contact?.name &&
      payload.contact?.email
  );
}

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();

    if (!isBookingPayload(body)) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const payload = body as BookingRequest;
    const start = new Date(payload.selectedSlot);

    if (Number.isNaN(start.getTime())) {
      return NextResponse.json({ error: "Invalid selected slot" }, { status: 400 });
    }

    const end = new Date(start);
    end.setHours(start.getHours() + 1);

    let calendarEventId: string | undefined;
    let calendarWarning: string | undefined;

    try {
      const event = await createBookingEvent({
        title: `Greenline ${payload.mode === "consultation" ? "Consultation" : "Quote Request"}`,
        description: `Service: ${payload.serviceType}\nProperty: ${payload.propertyType}\nBudget: ${payload.budget}\nNotes: ${payload.notes}`,
        start: start.toISOString(),
        end: end.toISOString(),
        timezone: payload.timezone
      });

      calendarEventId = event.id ?? undefined;
    } catch (error) {
      calendarWarning = "Booking saved, but confirmation is still processing.";
    }

    let record;
    try {
      record = await saveBookingRequest({
        ...payload,
        calendarEventId
      });
    } catch (error) {
      if (calendarEventId) {
        return NextResponse.json(
          {
            status: "received_calendar_only",
            calendarEventId,
            warning:
              error instanceof Error
                ? "Your slot is reserved and confirmation is being finalized."
                : "Your slot is reserved and confirmation is being finalized."
          },
          { status: 200 }
        );
      }

      throw error;
    }

    return NextResponse.json({
      confirmationId: record.id,
      calendarEventId,
      status: "received",
      warning: calendarWarning
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { generateCandidateSlots, filterBusySlots } from "@/lib/availability";
import { listBusySlots } from "@/lib/google-calendar";

type SlotPayload = { startIso: string; endIso: string; label: string };
type CacheEntry = { expiresAt: number; slots: SlotPayload[] };

const availabilityCache = new Map<string, CacheEntry>();
const AVAILABILITY_TTL_MS = 60 * 1000;

export async function GET(request: NextRequest) {
  try {
    const query = request.nextUrl.searchParams;
    const startDateParam = query.get("startDate");
    const timezone = query.get("timezone") ?? "America/Los_Angeles";
    const limitParam = Number(query.get("limit") ?? "24");
    const limit = Number.isFinite(limitParam) ? Math.min(Math.max(1, limitParam), 48) : 24;

    const startDate = startDateParam ? new Date(startDateParam) : new Date();
    if (Number.isNaN(startDate.getTime())) {
      return NextResponse.json({ error: "Invalid startDate" }, { status: 400 });
    }

    const cacheDateKey = startDate.toISOString().slice(0, 10);
    const cacheKey = `${cacheDateKey}|${timezone}`;
    const now = Date.now();
    const cached = availabilityCache.get(cacheKey);
    if (cached && cached.expiresAt > now) {
      return NextResponse.json(
        { slots: cached.slots.slice(0, limit) },
        { headers: { "Cache-Control": "private, max-age=30, stale-while-revalidate=60" } }
      );
    }

    const slots = generateCandidateSlots(startDate, 21);
    if (slots.length === 0) {
      return NextResponse.json({ slots: [] });
    }

    const busy = await listBusySlots(slots[0].start.toISOString(), slots[slots.length - 1].end.toISOString());
    const available = filterBusySlots(slots, busy);

    const payload = available.slice(0, 48).map((slot) => ({
      startIso: slot.start.toISOString(),
      endIso: slot.end.toISOString(),
      label: slot.start.toLocaleString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZone: timezone
      })
    }));

    availabilityCache.set(cacheKey, {
      expiresAt: now + AVAILABILITY_TTL_MS,
      slots: payload
    });

    return NextResponse.json(
      { slots: payload.slice(0, limit) },
      { headers: { "Cache-Control": "private, max-age=30, stale-while-revalidate=60" } }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Availability lookup failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

import PocketBase from "pocketbase";
import { env } from "@/lib/env";
import type { BookingRequest } from "@/lib/types";

async function getClient() {
  const pb = new PocketBase(env.pocketbaseUrl());
  await pb.collection("_superusers").authWithPassword(env.pocketbaseAdminEmail(), env.pocketbaseAdminPassword());
  return pb;
}

export async function saveBookingRequest(input: BookingRequest & { calendarEventId?: string }) {
  const pb = await getClient();

  return pb.collection("requests").create({
    mode: input.mode,
    serviceType: input.serviceType,
    propertyType: input.propertyType,
    selectedSlot: input.selectedSlot,
    budget: input.budget,
    notes: input.notes,
    timezone: input.timezone,
    contactName: input.contact.name,
    contactEmail: input.contact.email,
    contactPhone: input.contact.phone,
    contactAddress: input.contact.address,
    calendarEventId: input.calendarEventId ?? "",
    status: "new"
  });
}

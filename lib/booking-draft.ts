import type { BookingMode } from "@/lib/types";

export interface BookingDraft {
  mode: BookingMode;
  serviceType: string;
  selectedSlot: string;
  name: string;
  email: string;
  timezone: string;
}

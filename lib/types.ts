export type BookingMode = "consultation" | "quote";

export interface BookingRequest {
  mode: BookingMode;
  serviceType: string;
  propertyType: string;
  selectedSlot: string;
  budget: string;
  notes: string;
  timezone: string;
  contact: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
}

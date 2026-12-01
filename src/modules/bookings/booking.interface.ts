import type z from "zod";
import type { bookingValidation } from "./booking.validation.js";

export const BOOKING_STATUS = ["confirmed", "cancelled"] as const;
export type TBookingStatus = (typeof BOOKING_STATUS)[number];

export interface IBooking {
  id: number;
  event_id: number;
  attendee_id: number;
  tickets_booked: number;
  total_price: string;
  status: TBookingStatus;
  created_at: Date;
  updated_at: Date;
}

export type CreateBookingBody = z.infer<
  typeof bookingValidation.createBookingSchema.body
>;

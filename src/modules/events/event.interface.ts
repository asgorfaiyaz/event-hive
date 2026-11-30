import type z from "zod";
import type { createEventSchema, getEventsSchema } from "./event.validation.js";

export interface IEvent {
  id: number;
  title: string;
  description: string;
  category: string;
  date: Date;
  location: string;
  total_seats: number;
  available_seats: number;
  price: number;
  organizer_id: number;
  created_at: Date;
  updated_at: Date;
}

export type CreateEventBody = z.infer<typeof createEventSchema.body>;
export type GetEventsBody = z.infer<typeof getEventsSchema.query>;

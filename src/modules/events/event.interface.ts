import type z from "zod";
import type {
  createEventSchema,
  getEventByIdSchema,
  getEventsSchema,
} from "./event.validation.js";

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
export interface IEventWithOrganizer extends IEvent {
  organizer: {
    id: number;
    name: string;
    email: string;
  };
}

export type CreateEventBody = z.infer<typeof createEventSchema.body>;
export type GetEventsBody = z.infer<typeof getEventsSchema.query>;
export type GetEventByIdParams = z.infer<typeof getEventByIdSchema.params>;

import { z } from "zod";

const createBookingSchema = {
  body: z
    .object({
      event_id: z.number().int().positive("Event id must be a positive integer"),
      tickets_booked: z
        .number()
        .int()
        .positive("Tickets booked must be greater than 0"),
    })
    .strict(),
};

export const bookingValidation = {
  createBookingSchema,
};

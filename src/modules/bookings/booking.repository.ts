import pool from "../../config/database.js";
import type { IBooking } from "./booking.interface.js";

const createBooking = async (payload: {
  event_id: number;
  attendee_id: number;
  tickets_booked: number;
  total_price: string;
}) => {
  const query = `
    INSERT INTO bookings (
      event_id,
      attendee_id,
      tickets_booked,
      total_price,
      status
    )
    VALUES ($1, $2, $3, $4, 'confirmed')
    RETURNING *
  `;

  const result = await pool.query<IBooking>(query, [
    payload.event_id,
    payload.attendee_id,
    payload.tickets_booked,
    payload.total_price,
  ]);

  return result.rows[0] ?? null;
};

export const bookingRepository = {
  createBooking,
};

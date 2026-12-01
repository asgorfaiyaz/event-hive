import pool from "../../config/database.js";
import type { IBooking, IBookingWithEventRow } from "./booking.interface.js";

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
const getUserBookings = async (userId: number) => {
  const query = `
    SELECT 
    bookings.*,
    events.title as event_title,
    events.description as event_description,
    events.date as event_date,
    events.location as event_location
    FROM bookings
    JOIN events 
    ON bookings.event_id = events.id
    WHERE bookings.attendee_id = $1
    ORDER BY bookings.created_at DESC
  `;

  const result = await pool.query<IBookingWithEventRow>(query, [userId]);

  return result.rows;
};

export const bookingRepository = {
  createBooking,
  getUserBookings,
};

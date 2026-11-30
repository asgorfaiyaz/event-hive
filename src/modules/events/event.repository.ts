import pool from "../../config/database.js";
import type { CreateEventBody, IEvent } from "./event.interface.js";

const createEvent = async (payload: CreateEventBody, organizer_id: number) => {
  const result = await pool.query<IEvent>(
    `INSERT INTO events (
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizer_id
    )
    VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
    RETURNING *`,
    [
      payload.title,
      payload.description,
      payload.category,
      payload.date,
      payload.location,
      payload.total_seats,
      payload.price,
      organizer_id,
    ],
  );

  return result.rows[0] ?? null;
};

export const eventRepository = {
  createEvent,
};

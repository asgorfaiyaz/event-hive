import pool from "../../config/database.js";
import type {
  CreateEventBody,
  GetEventsBody,
  IEvent,
  IEventWithOrganizerRow,
} from "./event.interface.js";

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

const getEvents = async (payload: GetEventsBody) => {
  const search = payload.search?.trim();
  if (search) {
    const result = await pool.query<IEvent>(
      `
      SELECT * FROM events
      WHERE title ILIKE $1 OR description ILIKE $1
      `,
      [`%${search}%`],
    );

    return result.rows;
  }

  const result = await pool.query<IEvent>(
    `
    SELECT * FROM events
    ORDER BY created_at DESC
    `,
  );
  return result.rows;
};

const getEventById = async (
  id: number,
): Promise<IEventWithOrganizerRow | null> => {
  const query = `
    SELECT
    events.*,
    users.name AS organizer_name,
    users.email AS organizer_email
    FROM events
    JOIN users
    ON events.organizer_id = users.id
    WHERE events.id = $1
  `;

  const result = await pool.query<IEventWithOrganizerRow>(query, [id]);
  return result.rows[0] ?? null;
};

export const eventRepository = {
  createEvent,
  getEvents,
  getEventById,
};

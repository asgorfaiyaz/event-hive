import AppError from "../../utils/app-error.js";
import type {
  CreateEventBody,
  GetEventsBody,
  IEvent,
  IEventWithOrganizer,
} from "./event.interface.js";
import { eventRepository } from "./event.repository.js";

const createEvent = async (
  payload: CreateEventBody,
  organizerId: number | undefined,
): Promise<IEvent> => {
  if (!organizerId) {
    throw new AppError("Unauthorized", 401);
  }
  const newEvent = await eventRepository.createEvent(payload, organizerId);
  if (!newEvent) throw new AppError("Event creation failed", 500);
  return newEvent;
};

const getEvents = async (payload: GetEventsBody): Promise<IEvent[]> => {
  const events = await eventRepository.getEvents(payload);
  return events;
};

const getEventById = async (id: number): Promise<IEventWithOrganizer> => {
  const event = await eventRepository.getEventById(id);
  if (!event) throw new AppError("Event not found", 404);

  const { organizer_name, organizer_email, ...eventData } = event;
  return {
    ...eventData,
    organizer: {
      id: eventData.organizer_id,
      name: organizer_name,
      email: organizer_email,
    },
  };
};

export const eventService = {
  createEvent,
  getEvents,
  getEventById,
};

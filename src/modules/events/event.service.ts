import AppError from "../../utils/app-error.js";
import type { CreateEventBody, IEvent } from "./event.interface.js";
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
export const eventService = {
  createEvent,
};

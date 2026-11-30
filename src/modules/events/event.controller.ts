import type { RequestHandler } from "express";
import type { CreateEventBody } from "./event.interface.js";
import sendResponse from "../../utils/send-response.js";
import { eventService } from "./event.service.js";

const createEvent: RequestHandler<{}, {}, CreateEventBody> = async (
  req,
  res,
) => {
  const newEvent = await eventService.createEvent(req.body, req.user?.id);
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Event created successfully",
    data: newEvent,
  });
};

export const eventController = {
  createEvent,
};

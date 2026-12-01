import type { RequestHandler } from "express";
import type { CreateBookingBody } from "./booking.interface.js";
import { bookingService } from "./booking.service.js";
import sendResponse from "../../utils/send-response.js";

const createBooking: RequestHandler<{}, {}, CreateBookingBody> = async (
  req,
  res,
) => {
  const newBooking = await bookingService.createBooking({
    payload: req.body,
    attendeeId: req.user?.id,
  });
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Tickets booked successfully",
    data: newBooking,
  });
};

export const bookingController = {
  createBooking,
};

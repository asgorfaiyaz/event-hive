import { Router } from "express";
import { eventController } from "./event.controller.js";
import authenticate from "../../middlewares/authenticate.js";
import authorize from "../../middlewares/authorize.js";
import validateRequest from "../../middlewares/validate-request.js";
import {
  createEventSchema,
  getEventByIdSchema,
  getEventsSchema,
} from "./event.validation.js";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("organizer"),
  validateRequest(createEventSchema),
  eventController.createEvent,
);
router.get("/", validateRequest(getEventsSchema), eventController.getEvents);
router.get(
  "/:id",
  validateRequest(getEventByIdSchema),
  eventController.getEventById,
);

export default router;

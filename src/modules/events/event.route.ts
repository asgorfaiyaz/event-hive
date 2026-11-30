import { Router } from "express";
import { eventController } from "./event.controller.js";
import authenticate from "../../middlewares/authenticate.js";
import authorize from "../../middlewares/authorize.js";
import validateRequest from "../../middlewares/validate-request.js";
import { createEventSchema } from "./event.validation.js";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("organizer"),
  validateRequest(createEventSchema),
  eventController.createEvent,
);

export default router;

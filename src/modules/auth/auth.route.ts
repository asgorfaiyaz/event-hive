import { Router } from "express";
import { authController } from "./auth.controller.js";
import { authValidation } from "./auth.validation.js";
import validateRequest from "../../middlewares/validate-request.js";

const router = Router();

router.post(
  "/signup",
  validateRequest(authValidation.signUpSchema),
  authController.signUpUser,
);

export default router;

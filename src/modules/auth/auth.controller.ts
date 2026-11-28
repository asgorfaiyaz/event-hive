import type { RequestHandler } from "express";
import type { SignUpBody } from "./auth.validation.js";
import { authService } from "./auth.service.js";
import sendResponse from "../../utils/send-response.js";

const signUpUser: RequestHandler<{}, {}, SignUpBody> = async (req, res) => {
  const user = await authService.signUpUser(req.body);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "User registered successfully",
    data: user,
  });
};

export const authController = {
  signUpUser,
};

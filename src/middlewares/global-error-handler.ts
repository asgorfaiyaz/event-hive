import type { ErrorRequestHandler } from "express";
import AppError from "../utils/app-error.js";
import sendResponse from "../utils/send-response.js";

const globalErrorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  let statusCode = 500;
  let message = "Internal Server Error";

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  }

  console.error(err);
  sendResponse(res, { statusCode, success: false, message });
};

export default globalErrorHandler;

import cors from "cors";
import express from "express";
import globalErrorHandler from "./middlewares/global-error-handler.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use(globalErrorHandler);
export default app;

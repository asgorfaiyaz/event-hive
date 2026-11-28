import cors from "cors";
import express from "express";
import globalErrorHandler from "./middlewares/global-error-handler.js";
import authRoutes from "./modules/auth/auth.route.js";
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/auth", authRoutes);

app.use(globalErrorHandler);
export default app;

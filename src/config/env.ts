import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: process.env.PORT ?? "5000",
  database_url: process.env.DATABASE_URL as string,
  jwt_secret: process.env.JWT_SECRET as string,
  jwt_refresh_secret: process.env.JWT_REFRESH_SECRET as string,
};

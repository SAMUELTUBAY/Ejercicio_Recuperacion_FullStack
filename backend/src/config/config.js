import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: process.env.PORT || 9000,
  origin: process.env.ORIGIN || "http://localhost:5173",
  jwtSecret: process.env.JWT_SECRET || "secret"
};
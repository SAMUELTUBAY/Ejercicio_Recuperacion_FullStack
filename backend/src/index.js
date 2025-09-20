import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import morgan from "morgan";
import { config } from "./config/config.js";

import authRoutes from "./routes/auth.routes.js";
import taskRoutes from "./routes/tasks.routes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors({ origin: config.origin, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Healthcheck
app.get("/health", (_, res) => res.json({ ok: true }));

// Arranque
app.listen(config.port, () => {
  console.log(`API corriendo en http://localhost:${config.port}`);
});
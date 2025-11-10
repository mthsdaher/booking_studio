import express from "express";
import compression from "compression";
import cors from "cors";
import morgan from "morgan";
import { env, isDevelopment } from "./config/env";
import apiRoutes from "./routes";
import { apiRateLimiter } from "./middleware/rateLimiter";
import { errorHandler, notFound } from "./middleware/errorHandler";
import { scheduleReminderJob } from "./jobs/reminderCron";
import swaggerUi from "swagger-ui-express";
import { openApiDocument } from "../openapi";

const corsOrigins = env.CORS_ORIGIN
  ? env.CORS_ORIGIN.split(",").map((origin) => origin.trim())
  : ["http://localhost:5173"];

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(compression());
app.use(
  cors({
    origin: corsOrigins,
    credentials: true,
  })
);

if (isDevelopment) {
  app.use(morgan("dev"));
}

app.get("/healthz", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openApiDocument));
app.get("/api/docs.json", (_req, res) => {
  res.json(openApiDocument);
});

app.use(`/api/${env.API_VERSION}`, apiRateLimiter, apiRoutes);
app.use(notFound);
app.use(errorHandler);

scheduleReminderJob();

export default app;


import type { NextFunction, Request, Response } from "express";
import { logger } from "../config/logger";

interface AppError extends Error {
  status?: number;
  details?: unknown;
}

export function notFound(_req: Request, res: Response) {
  res.status(404).json({ message: "Not found" });
}

export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const status = err.status ?? 500;
  const payload: Record<string, unknown> = {
    message: status === 500 ? "Internal Server Error" : err.message,
  };

  if (err.details) {
    payload.details = err.details;
  }

  if (status >= 500) {
    logger.error(err);
  } else {
    logger.warn(err);
  }

  res.status(status).json(payload);
}


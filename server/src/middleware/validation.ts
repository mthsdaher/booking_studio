import type { Request, Response, NextFunction } from "express";
import type { ZodSchema } from "zod";

function parseRequest<T>(
  schema: ZodSchema<T>,
  data: unknown,
  onSuccess: (parsed: T) => void
) {
  const result = schema.safeParse(data);
  if (!result.success) {
    const issues = result.error.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message,
    }));
    const error: any = new Error("Validation error");
    error.status = 400;
    error.details = issues;
    throw error;
  }
  onSuccess(result.data);
}

export function validateBody<T>(schema: ZodSchema<T>) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      parseRequest(schema, req.body, (parsed) => {
        req.body = parsed;
      });
      next();
    } catch (error) {
      next(error);
    }
  };
}

export function validateQuery<T>(schema: ZodSchema<T>) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      parseRequest(schema, req.query, (parsed) => {
        req.query = parsed as any;
      });
      next();
    } catch (error) {
      next(error);
    }
  };
}

export function validateParams<T>(schema: ZodSchema<T>) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      parseRequest(schema, req.params, (parsed) => {
        req.params = parsed as any;
      });
      next();
    } catch (error) {
      next(error);
    }
  };
}


import type { Request, Response, NextFunction } from "express";
import { supabaseClient } from "../config/supabase";

declare global {
  namespace Express {
    interface User {
      id: string;
      email: string;
    }

    interface Request {
      user?: User;
      accessToken?: string;
    }
  }
}

function extractToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader) return null;

  const [scheme, token] = authHeader.split(" ");
  if (!scheme || !token || scheme.toLowerCase() !== "bearer") {
    return null;
  }
  return token;
}

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({ message: "Missing authorization token" });
    }

    const { data, error } = await supabaseClient.auth.getUser(token);
    if (error || !data.user) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    req.user = {
      id: data.user.id,
      email: data.user.email ?? "",
    };
    req.accessToken = token;
    next();
  } catch (error) {
    next(error);
  }
}

export async function optionalAuth(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  try {
    const token = extractToken(req);
    if (!token) {
      return next();
    }
    const { data } = await supabaseClient.auth.getUser(token);
    if (data.user) {
      req.user = {
        id: data.user.id,
        email: data.user.email ?? "",
      };
      req.accessToken = token;
    }
    next();
  } catch (error) {
    next(error);
  }
}


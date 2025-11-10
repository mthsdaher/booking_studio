import type { Request, Response, NextFunction } from "express";
import {
  getProfileByUserId,
  updateProfile,
  getUserStats,
} from "../services/auth.service";

export async function handleGetProfile(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const profile = await getProfileByUserId(req.user.id);
    res.json({ profile });
  } catch (error) {
    next(error);
  }
}

export async function handleUpdateProfile(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const profile = await updateProfile(req.user.id, req.body);
    res.json({ profile });
  } catch (error) {
    next(error);
  }
}

export async function handleGetUserStats(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const stats = await getUserStats(req.user.id);
    res.json({ stats });
  } catch (error) {
    next(error);
  }
}


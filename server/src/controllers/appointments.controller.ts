import type { Request, Response, NextFunction } from "express";
import {
  createAppointment,
  deleteAppointment,
  getAppointmentById,
  listAppointments,
  updateAppointment,
} from "../services/appointment.service";

export async function handleListAppointments(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const result = await listAppointments(req.user.id, req.query as any);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

export async function handleGetAppointment(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const result = await getAppointmentById(req.user.id, req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

export async function handleCreateAppointment(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const result = await createAppointment(req.user.id, req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

export async function handleUpdateAppointment(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const result = await updateAppointment(req.user.id, req.params.id, req.body);
    res.json({ appointment: result, notificationsSent: true });
  } catch (error) {
    next(error);
  }
}

export async function handleDeleteAppointment(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const result = await deleteAppointment(req.user.id, req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
}


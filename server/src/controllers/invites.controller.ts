import type { Request, Response, NextFunction } from "express";
import { listInvites, respondToInvite } from "../services/invite.service";

export async function handleListInvites(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const invites = await listInvites(req.user, req.query.status as string | undefined);
    res.json({ invites });
  } catch (error) {
    next(error);
  }
}

export async function handleRespondInvite(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const invite = await respondToInvite(
      req.params.id,
      req.user,
      req.body.status,
      req.body.message
    );

    res.json({ invite, notificationSent: true });
  } catch (error) {
    next(error);
  }
}


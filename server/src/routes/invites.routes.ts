import { Router } from "express";
import {
  handleListInvites,
  handleRespondInvite,
} from "../controllers/invites.controller";
import { requireAuth } from "../middleware/auth";
import { inviteRespondSchema } from "../models/schemas";
import { validateBody } from "../middleware/validation";

const router = Router();

router.get("/", requireAuth, handleListInvites);
router.put(
  "/:id/respond",
  requireAuth,
  validateBody(inviteRespondSchema),
  handleRespondInvite
);

export default router;


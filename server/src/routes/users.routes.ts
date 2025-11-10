import { Router } from "express";
import {
  handleGetProfile,
  handleGetUserStats,
  handleUpdateProfile,
} from "../controllers/users.controller";
import { requireAuth } from "../middleware/auth";
import { validateBody } from "../middleware/validation";
import { updateProfileSchema } from "../models/schemas";

const router = Router();

router.get("/profile", requireAuth, handleGetProfile);
router.put(
  "/profile",
  requireAuth,
  validateBody(updateProfileSchema),
  handleUpdateProfile
);
router.get("/stats", requireAuth, handleGetUserStats);

export default router;


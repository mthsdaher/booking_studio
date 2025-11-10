import { Router } from "express";
import authRoutes from "./auth.routes";
import appointmentRoutes from "./appointments.routes";
import inviteRoutes from "./invites.routes";
import aiRoutes from "./ai.routes";
import userRoutes from "./users.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/appointments", appointmentRoutes);
router.use("/invites", inviteRoutes);
router.use("/ai", aiRoutes);
router.use("/users", userRoutes);

export default router;


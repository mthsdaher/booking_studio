import { Router } from "express";
import {
  handleCreateAppointment,
  handleDeleteAppointment,
  handleGetAppointment,
  handleListAppointments,
  handleUpdateAppointment,
} from "../controllers/appointments.controller";
import {
  appointmentCreateSchema,
  appointmentQuerySchema,
  appointmentUpdateSchema,
} from "../models/schemas";
import { validateBody, validateQuery } from "../middleware/validation";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.get(
  "/",
  requireAuth,
  validateQuery(appointmentQuerySchema),
  handleListAppointments
);
router.get("/:id", requireAuth, handleGetAppointment);
router.post(
  "/",
  requireAuth,
  validateBody(appointmentCreateSchema),
  handleCreateAppointment
);
router.put(
  "/:id",
  requireAuth,
  validateBody(appointmentUpdateSchema),
  handleUpdateAppointment
);
router.delete("/:id", requireAuth, handleDeleteAppointment);

export default router;


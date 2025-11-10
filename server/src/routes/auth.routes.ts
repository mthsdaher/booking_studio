import { Router } from "express";
import {
  handleForgotPassword,
  handleLogin,
  handleLogout,
  handleResetPassword,
  handleSignUp,
} from "../controllers/auth.controller";
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  signupSchema,
} from "../models/schemas";
import { validateBody } from "../middleware/validation";
import { optionalAuth } from "../middleware/auth";

const router = Router();

router.post("/signup", validateBody(signupSchema), handleSignUp);
router.post("/login", validateBody(loginSchema), handleLogin);
router.post("/logout", optionalAuth, handleLogout);
router.post(
  "/forgot-password",
  validateBody(forgotPasswordSchema),
  handleForgotPassword
);
router.post(
  "/reset-password",
  validateBody(resetPasswordSchema),
  handleResetPassword
);

export default router;


import type { Request, Response, NextFunction } from "express";
import {
  signUp,
  signIn,
  signOut,
  sendPasswordReset,
  resetPassword,
} from "../services/auth.service";

export async function handleSignUp(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await signUp(req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

export async function handleLogin(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await signIn(req.body);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function handleLogout(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await signOut(req.accessToken);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function handleForgotPassword(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await sendPasswordReset(req.body.email);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function handleResetPassword(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await resetPassword(req.body.token, req.body.password);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}


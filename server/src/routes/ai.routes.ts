import { Router } from "express";
import {
  handleAIFeedback,
  handleGenerateReminder,
  handleParseNaturalLanguage,
  handleSuggestTimes,
} from "../controllers/ai.controller";
import {
  feedbackSchema,
  generateReminderSchema,
  parseNaturalLanguageSchema,
  suggestTimesSchema,
} from "../models/schemas";
import { validateBody } from "../middleware/validation";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.post(
  "/parse-natural-language",
  requireAuth,
  validateBody(parseNaturalLanguageSchema),
  handleParseNaturalLanguage
);

router.post(
  "/suggest-times",
  requireAuth,
  validateBody(suggestTimesSchema),
  handleSuggestTimes
);

router.post(
  "/generate-reminder",
  requireAuth,
  validateBody(generateReminderSchema),
  handleGenerateReminder
);

router.post(
  "/feedback",
  requireAuth,
  validateBody(feedbackSchema),
  handleAIFeedback
);

export default router;


import type { Request, Response, NextFunction } from "express";
import {
  generateReminderMessage,
  parseNaturalLanguageCommand,
  suggestTimeSlots,
} from "../services/gemini.service";
import { supabaseClient } from "../config/supabase";

async function logInteraction(params: {
  userId: string;
  type: "natural_language" | "suggest_times" | "generate_reminder";
  input: unknown;
  output: unknown;
  success: boolean;
}) {
  await supabaseClient.from("ai_interactions").insert({
    user_id: params.userId,
    interaction_type: params.type,
    input: JSON.stringify(params.input),
    output: params.output ? JSON.stringify(params.output) : null,
    success: params.success,
  });
}

export async function handleParseNaturalLanguage(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const result = await parseNaturalLanguageCommand(
      req.user.id,
      req.body.input,
      req.body.currentDate
    );

    await logInteraction({
      userId: req.user.id,
      type: "natural_language",
      input: req.body,
      output: result,
      success: true,
    });

    res.json(result);
  } catch (error) {
    if (req.user) {
      await logInteraction({
        userId: req.user.id,
        type: "natural_language",
        input: req.body,
        output: { error: (error as Error).message },
        success: false,
      }).catch(() => undefined);
    }
    next(error);
  }
}

export async function handleSuggestTimes(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const result = await suggestTimeSlots(req.user.id, req.body);

    await logInteraction({
      userId: req.user.id,
      type: "suggest_times",
      input: req.body,
      output: result,
      success: true,
    });

    res.json(result);
  } catch (error) {
    if (req.user) {
      await logInteraction({
        userId: req.user.id,
        type: "suggest_times",
        input: req.body,
        output: { error: (error as Error).message },
        success: false,
      }).catch(() => undefined);
    }
    next(error);
  }
}

export async function handleGenerateReminder(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const result = await generateReminderMessage(req.body);

    await logInteraction({
      userId: req.user.id,
      type: "generate_reminder",
      input: req.body,
      output: result,
      success: true,
    });

    res.json(result);
  } catch (error) {
    if (req.user) {
      await logInteraction({
        userId: req.user.id,
        type: "generate_reminder",
        input: req.body,
        output: { error: (error as Error).message },
        success: false,
      }).catch(() => undefined);
    }
    next(error);
  }
}

export async function handleAIFeedback(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { error } = await supabaseClient
      .from("ai_interactions")
      .update({
        feedback_rating: req.body.rating,
        feedback_comment: req.body.comment ?? null,
      })
      .eq("id", req.body.interactionId)
      .eq("user_id", req.user.id);

    if (error) {
      const err: any = new Error(error.message);
      err.status = 400;
      throw err;
    }

    res.json({ message: "Feedback received, thank you!" });
  } catch (error) {
    next(error);
  }
}


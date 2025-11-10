import cron from "node-cron";
import { processPendingReminders } from "../services/reminder.service";
import { logger } from "../config/logger";

export function scheduleReminderJob() {
  cron.schedule("*/5 * * * *", async () => {
    try {
      await processPendingReminders();
    } catch (error) {
      logger.error("Reminder job failed", error);
    }
  });

  logger.info("Reminder cron scheduled to run every 5 minutes");
}


import { supabaseClient } from "../config/supabase";
import { sendReminderEmail } from "./email.service";
import { logger } from "../config/logger";

export async function processPendingReminders() {
  const now = new Date().toISOString();
  const { data, error } = await supabaseClient
    .from("reminders")
    .select(
      "*, appointments!inner (title,start_time,user_id), profiles!inner (email, notification_preferences)"
    )
    .eq("sent", false)
    .lte("reminder_time", now);

  if (error || !data) {
    if (error) {
      logger.error("Failed to fetch reminders", error);
    }
    return;
  }

  for (const reminder of data) {
    try {
      await sendReminderEmail({
        to: reminder.profiles.email,
        subject: `Reminder: ${reminder.appointments.title}`,
        message:
          reminder.message ??
          `Reminder for ${reminder.appointments.title} at ${new Date(
            reminder.appointments.start_time
          ).toLocaleString()}`,
      });

      await supabaseClient
        .from("reminders")
        .update({ sent: true, sent_at: new Date().toISOString() })
        .eq("id", reminder.id);
    } catch (error) {
      logger.error("Failed to send reminder", error);
      await supabaseClient
        .from("reminders")
        .update({ error: (error as Error).message })
        .eq("id", reminder.id);
    }
  }
}


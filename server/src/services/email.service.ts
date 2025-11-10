import { Resend } from "resend";
import { env } from "../config/env";
import { logger } from "../config/logger";

const resend = env.RESEND_API_KEY
  ? new Resend(env.RESEND_API_KEY)
  : null;

export async function sendEmail(to: string, subject: string, html: string) {
  if (!resend) {
    logger.warn("Resend API key missing. Email skipped.", { to, subject });
    return;
  }

  await resend.emails.send({
    from: env.EMAIL_FROM ?? "Booking <noreply@booking.app>",
    to,
    subject,
    html,
  });
}

export async function sendInviteEmail(
  invite: { email: string; appointmentTitle: string; startTime: string },
  organizerName: string
) {
  const subject = `Invitation: ${invite.appointmentTitle}`;
  const html = `
    <p>You have been invited by ${organizerName} to <strong>${invite.appointmentTitle}</strong>.</p>
    <p>Scheduled for ${new Date(invite.startTime).toLocaleString()}</p>
    <p>Please respond in the Booking app.</p>
  `;

  await sendEmail(invite.email, subject, html);
}

export async function sendReminderEmail(params: {
  to: string;
  subject: string;
  message: string;
}) {
  const html = `<p>${params.message.replace(/\n/g, "<br/>")}</p>`;
  await sendEmail(params.to, params.subject, html);
}


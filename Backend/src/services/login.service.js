import { sendEmail } from "./sendEmail.service.js";

export const loginEmail = async (userEmail, name) => {
  const subject = "Welcome to Backend Ledger!";
  const text = `Hi ${name},\n\nThank you for logging in to Backend Ledger! We're excited to have you back.\n\nBest regards,\nThe Backend Ledger Team`;
  const html = `<p>Hi ${name},</p><p>Thank you for logging in to Backend Ledger! We're excited to have you back.</p><p>Best regards,<br>The Backend Ledger Team</p>`;
  await sendEmail(userEmail, subject, text, html);
};

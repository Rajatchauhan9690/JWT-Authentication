import { sendEmail } from "./sendEmail.service.js";

export const registerEmail = async (userEmail, name, otp) => {
  const subject = "Verify Your Email";

  const text = `
Hi ${name},

Thank you for registering.

Your OTP is: ${otp}

This OTP is valid for a limited time.

Best regards,
Backend Ledger Team
`;

  const html = `
    <p>Hi ${name},</p>
    <p>Thank you for registering.</p>
    <h2>${otp}</h2>
    <p>This OTP is valid for a limited time.</p>
    <p>Best regards,<br>Backend Ledger Team</p>
  `;

  await sendEmail(userEmail, subject, text, html);
};

import { sendEmail } from "./sendEmail.service.js";

export const sendOtpEmail = async (email, otp) => {
  const subject = "OTP Verification";

  const text = `Your OTP Code is ${otp}.`

  This OTP expires in 2 minutes.

  Best regards,
  
  The Backend Ledger Team`;

  const html = `
    <p>Your OTP Code is:</p>
    <h1>${otp}</h1>
    <p>This OTP expires in 2 minutes.</p>
    <p>Best regards,<br>The Backend Ledger Team</p>
  `;

  await sendEmail(email, subject, text, html);
};

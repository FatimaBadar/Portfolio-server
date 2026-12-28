import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config()

// Render's free plan blocks outbound SMTP, so production sends through Resend's HTTP API.
// Without RESEND_API_KEY (e.g. locally) it falls back to Gmail SMTP.
let transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
});

async function sendWithResend({ to, subject, text, replyTo }) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM || "Portfolio <onboarding@resend.dev>",
      to,
      subject,
      text,
      reply_to: replyTo ? `${replyTo.name} <${replyTo.address}>` : undefined,
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Resend API error ${response.status}: ${await response.text()}`);
  }
  return response.json();
}

export default async function sendMail(mailOptions) {
  if (process.env.RESEND_API_KEY) {
    return sendWithResend(mailOptions);
  }
  return transporter.sendMail(mailOptions);
}

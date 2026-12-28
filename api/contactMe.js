import express from "express";
import transporter from "../emailConfig.js"
import dotenv from "dotenv";

dotenv.config();
const router = express.Router()

const EMAIL_REGEX = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;
const isText = (value, max) => typeof value === "string" && value.trim().length > 0 && value.length <= max;
// Strip CR/LF so user input can't inject extra headers
const singleLine = (value) => value.replace(/[\r\n]+/g, " ").trim();

router.post('/', async (req, res) => {
  const { firstname, lastname, email, message } = req.body?.EmailPayload ?? {};

  if (!isText(firstname, 100) || !isText(lastname, 100) || !isText(email, 254) || !isText(message, 5000)
    || !EMAIL_REGEX.test(email)) {
    return res.status(400).json({ message: "Invalid or missing contact form data" });
  }

  const name = singleLine(`${firstname} ${lastname}`);
  const mailOptions = {
    // Send from our own account; the visitor's address goes in Reply-To so it can't spoof the sender
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    replyTo: { name, address: singleLine(email) },
    subject: "Portfolio contact form",
    text: `From: ${name} (${email}):\n\n   ${message}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ message: "Message Sent" });
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return res.status(500).json({ message: "Failed to send message" });
  }
});

export default router;

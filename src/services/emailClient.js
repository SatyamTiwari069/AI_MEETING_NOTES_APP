import { Resend } from 'resend';

// Load API key + sender email from environment
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const RESEND_FROM = process.env.RESEND_FROM || "onboarding@resend.dev"; 
// fallback to Resend's sandbox email

if (!RESEND_API_KEY) {
  throw new Error("RESEND_API_KEY missing. Please add it to your .env file");
}

const resend = new Resend(RESEND_API_KEY);

export async function sendEmail({ to, subject, html, text }) {
  if (!to || to.length === 0) throw new Error("Recipient 'to' is required");

  const payload = {
    from: RESEND_FROM,
    to,
    subject: subject || "Meeting Summary",
    html: html || `<pre>${(text || "").replace(/</g, "&lt;")}</pre>`,
    text: text || ""
  };

  const result = await resend.emails.send(payload);
  return result;
}

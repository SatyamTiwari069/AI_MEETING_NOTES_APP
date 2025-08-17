import { Router } from "express";
import { validateEmailBody } from "../utils/validators.js";
import { sendEmail } from "../services/emailClient.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { to, subject, content } = validateEmailBody(req.body);
    const result = await sendEmail({ to, subject, html: content, text: content });
    res.json({ ok: true, result });
  } catch (err) {
    console.error(err);
    res.status(400).json({ ok: false, error: err.message || "Email send failed" });
  }
});

export default router;

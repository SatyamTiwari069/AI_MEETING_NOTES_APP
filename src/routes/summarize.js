import { Router } from "express";
import { validateSummarizeBody } from "../utils/validators.js";
import { generateSummary } from "../services/groqClient.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { transcript, instruction } = validateSummarizeBody(req.body);
    const summary = await generateSummary({ transcript, instruction });
    res.json({ ok: true, summary });
  } catch (err) {
    console.error(err);
    res.status(400).json({ ok: false, error: err.message || "Summarization failed" });
  }
});

export default router;

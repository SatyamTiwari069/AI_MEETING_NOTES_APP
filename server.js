import express from "express";
import dotenv from "dotenv";
import 'dotenv/config';
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import summarizeRouter from "./src/routes/summarize.js";
import emailRouter from "./src/routes/email.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "2mb" }));

// Static frontend
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/summarize", summarizeRouter);
app.use("/api/send-email", emailRouter);

// Fallback to index.html for root
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

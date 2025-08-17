export function validateSummarizeBody(body) {
  const { transcript, instruction } = body || {};
  if (!transcript || typeof transcript !== "string" || transcript.trim().length < 5) {
    throw new Error("Provide a valid 'transcript' (>= 5 chars).");
  }
  if (instruction && typeof instruction !== "string") {
    throw new Error("'instruction' must be a string.");
  }
  return { transcript: transcript.trim(), instruction: (instruction || "").trim() };
}

export function validateEmailBody(body) {
  let { to, subject, content } = body || {};
  if (!to) throw new Error("'to' is required (string or array).");
  if (typeof to === "string") {
    to = to.split(",").map(s => s.trim()).filter(Boolean);
  }
  if (!Array.isArray(to) || to.length === 0) {
    throw new Error("Provide at least one recipient email.");
  }
  subject = subject || "Meeting Summary";
  content = content || "";
  return { to, subject, content };
}

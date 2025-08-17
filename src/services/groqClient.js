import fetch from "node-fetch";

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_MODEL = process.env.GROQ_MODEL || "llama-3.1-8b-instant";



// Helper to call Groq (OpenAI-compatible Chat Completions)
export async function generateSummary({ transcript, instruction }) {
  if (!GROQ_API_KEY) throw new Error("GROQ_API_KEY missing");

  const systemPrompt = `
You are a meeting-notes summarizer. You accept a raw transcript and a user instruction.
Return a concise, well-structured summary that strictly follows the instruction style.
Prefer bullet points, include Action Items (who/what/when), Risks/Decisions when relevant.
Keep it skimmable and business-friendly.
`;

  const userPrompt = `
INSTRUCTION:
${instruction || "Summarize in crisp bullet points with Action Items at the end."}

TRANSCRIPT:
${transcript}
`;

  const resp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${GROQ_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [
        { role: "system", content: systemPrompt.trim() },
        { role: "user", content: userPrompt.trim() }
      ],
      temperature: 0.2,
      max_tokens: 1200
    })
  });

  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(`Groq error ${resp.status}: ${text}`);
  }

  const data = await resp.json();
  const content = data?.choices?.[0]?.message?.content || "";
  return content.trim();
}

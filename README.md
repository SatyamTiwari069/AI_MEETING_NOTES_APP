# AI Meeting Notes — Summarize & Share

A tiny full‑stack app to upload/paste transcripts, apply a custom instruction, generate an **editable** AI summary (Groq), and send it via **Resend**.

## Features
- Upload `.txt` or paste transcript
- Custom prompt/instruction (e.g., "executive bullets", "action items only")
- AI summary (Groq Chat Completions) returned as structured text
- Edit summary before sharing
- Email to one or more recipients (Resend)

## Tech Stack
- **Backend:** Node.js, Express
- **AI:** Groq (OpenAI‑compatible Chat Completions)
- **Email:** Resend
- **Frontend:** Plain HTML + Vanilla JS served from `/public`

## Getting Started

### Prerequisites
- Node.js 18+ (20+ recommended)
- Resend verified sender domain for production deliverability

### Setup
```bash
git clone <repo> ai-meeting-notes
cd ai-meeting-notes
cp .env.example .env
# Fill GROQ_API_KEY, RESEND_API_KEY, RESEND_FROM
npm install
npm run dev
```

Open http://localhost:3000

### Environment Variables
- `PORT` (default: 3000)
- `GROQ_API_KEY` — your Groq API key
- `GROQ_MODEL` — default `llama-3.1-70b-versatile`
- `RESEND_API_KEY` — your Resend API key
- `RESEND_FROM` — verified sender (e.g., `notes@yourdomain.com`)

### API

**POST /api/summarize**
```json
{
  "transcript": "string (>=5 chars)",
  "instruction": "string (optional)"
}
```
**Response**
```json
{ "ok": true, "summary": "..." }
```

**POST /api/send-email**
```json
{
  "to": "a@b.com, c@d.com",
  "subject": "optional",
  "content": "<p>HTML or plain text</p>"
}
```
**Response**
```json
{ "ok": true, "result": { } }
```

## Notes
- Keep API keys **only** in `.env`.
- For more deterministic summaries, keep `temperature` low.
- You can swap models by changing `GROQ_MODEL`.

## License
MIT

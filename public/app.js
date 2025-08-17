const fileInput = document.getElementById("fileInput");
const transcriptEl = document.getElementById("transcript");
const instructionEl = document.getElementById("instruction");
const summaryEl = document.getElementById("summary");
const generateBtn = document.getElementById("generateBtn");
const genStatus = document.getElementById("genStatus");
const sendBtn = document.getElementById("sendBtn");
const sendStatus = document.getElementById("sendStatus");

fileInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const text = await file.text();
  transcriptEl.value = text;
});

generateBtn.addEventListener("click", async () => {
  const transcript = transcriptEl.value.trim();
  const instruction = instructionEl.value.trim();
  if (transcript.length < 5) {
    alert("Please provide a transcript (>= 5 characters).");
    return;
  }
  genStatus.textContent = " Generating...";
  try {
    const res = await fetch("/api/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transcript, instruction })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Failed");
    summaryEl.value = data.summary || "";
    genStatus.textContent = " Done.";
  } catch (err) {
    console.error(err);
    genStatus.textContent = " Error.";
    alert("Summarization failed: " + err.message);
  }
});

sendBtn.addEventListener("click", async () => {
  const recipients = document.getElementById("recipients").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const content = summaryEl.value.trim();
  if (!recipients) {
    alert("Provide recipient email(s).");
    return;
  }
  if (!content) {
    alert("Summary is empty.");
    return;
  }
  sendStatus.textContent = " Sending...";
  try {
    const res = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to: recipients, subject, content })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Failed");
    sendStatus.textContent = " Sent!";
  } catch (err) {
    console.error(err);
    sendStatus.textContent = " Error.";
    alert("Email failed: " + err.message);
  }
});

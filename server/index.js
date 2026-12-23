import "dotenv/config";
import express from "express";
import OpenAI from "openai";

const app = express();
app.use(express.json({ limit: "1mb" }));

const port = Number(process.env.PORT || 3001);
const apiKey = process.env.OPENAI_API_KEY;
const openai = apiKey ? new OpenAI({ apiKey }) : null;

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, configured: Boolean(openai) });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!openai) {
      return res.status(503).json({ error: "Hindi pa naka-set ang OPENAI_API_KEY sa server/.env file." });
    }

    const { messages } = req.body ?? {};
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 30) {
      return res.status(400).json({ error: "Magpadala ng 1 hanggang 30 na chat messages." });
    }

    const cleanMessages = messages
      .filter((m) => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .map((m) => ({ role: m.role, content: m.content.slice(0, 8000) }));

    if (!cleanMessages.length || cleanMessages.at(-1).role !== "user") {
      return res.status(400).json({ error: "Dapat ang huling message ay mula sa user." });
    }

    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: "You are KOUJI AI, a friendly, helpful, and honest AI assistant. Reply in the user's language. For Filipino users, use natural Filipino/Taglish when appropriate. Explain clearly and never claim to have performed actions you cannot perform.",
      input: cleanMessages.map((m) => ({
        role: m.role,
        content: [{ type: "input_text", text: m.content }]
      }))
    });

    res.json({ reply: response.output_text || "Pasensya na, wala akong nabuong sagot. Subukan ulit." });
  } catch (error) {
    console.error("Chat API error:", error?.message || error);
    res.status(500).json({ error: "Nagkaproblema sa AI service. Tingnan ang server terminal at API settings." });
  }
});

app.listen(port, () => {
  console.log(`KOUJI AI server running at http://localhost:${port}`);
});
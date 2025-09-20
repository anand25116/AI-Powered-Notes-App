// backend/routes/aiRoutes.js
const express = require("express");
const router = express.Router();
const OpenAI = require("openai"); // v5 default import
require("dotenv").config();

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// POST /api/ai/summarize
router.post("/summarize", async (req, res) => {
  const { text, action } = req.body;

  if (!text || !action) {
    return res.status(400).json({ error: "Missing text or action" });
  }

  try {
    // Create prompt based on action
    const prompt =
      action === "summarize"
        ? `Summarize this note in a concise way:\n\n${text}`
        : `Rephrase this note in a clear and professional way:\n\n${text}`;

    // Chat completion request (gpt-3.5-turbo)
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 300,
    });

    // Extract the AI response
    const result = response.choices[0].message.content.trim();
    res.json({ result });
  } catch (err) {
    console.error("OpenAI error:", err);
    res.status(500).json({ error: "AI processing failed" });
  }
});

module.exports = router;

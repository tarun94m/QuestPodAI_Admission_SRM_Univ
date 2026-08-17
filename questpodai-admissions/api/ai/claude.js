// Vercel serverless function — this is what AdmissionModule.jsx's callClaude()
// posts to at /api/ai/claude. Runs server-side only, so the Anthropic API key
// never reaches the browser.
//
// Set ANTHROPIC_API_KEY in Vercel: Project → Settings → Environment Variables
// (add it for Production, Preview, and Development).

import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  // TODO before this touches real student data: add auth here (check a
  // session cookie / JWT / Vercel-protected route) so this endpoint isn't an
  // open door to your Anthropic bill for anyone who finds the URL.

  const { prompt, system } = req.body || {};

  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({ error: "Missing 'prompt' in request body" });
  }

  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-5",
      max_tokens: 1000,
      system: system || undefined,
      messages: [{ role: "user", content: prompt }],
    });

    const text = message.content?.[0]?.type === "text" ? message.content[0].text : "";
    return res.status(200).json({ text });
  } catch (err) {
    console.error("Anthropic API error:", err?.message || err);
    return res.status(502).json({ error: "AI request failed", detail: err?.message });
  }
}

import express from "express";
import cors from "cors";
import dotenv from "dotenv"; // ✅ missing import
import { AVAILABLE_MODELS } from "./data.js";
import { generateText } from "ai";

import { createOpenAI } from "@ai-sdk/openai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createAnthropic } from "@ai-sdk/anthropic";
import { createMistral } from "@ai-sdk/mistral";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ 1. Setup provider clients
const openai = createOpenAI({ apiKey: process.env.OPENAI_API_KEY });
const google = createGoogleGenerativeAI({ apiKey: process.env.GOOGLE_API_KEY });
const anthropic = createAnthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const mistral = createMistral({ apiKey: process.env.MISTRAL_API_KEY });

// ✅ 2. Model router
function getModel(modelId) {
  if (modelId.startsWith("gpt-")) return openai(modelId);
  if (modelId.startsWith("gemini-")) return google(modelId);
  if (modelId.startsWith("claude-")) return anthropic(modelId);
  if (modelId.startsWith("mistral-")) return mistral(modelId);
  throw new Error(`Unsupported model: ${modelId}`);
}

// ✅ 3. Fix: make route async
// app.post("/getResponse", async (req, res) => {
//   try {
//     const { modelId, prompt } = req.body;
//     console.log("Received request:", { modelId, prompt }); // Debug log

//     if (!modelId) return res.status(400).json({ error: "modelId required" });
//     if (!prompt) return res.status(400).json({ error: "prompt required" });

//     const model = getModel(modelId);
//     const { text } = await generateText({ model, prompt });
//     console.log("Generated text:", text); // Debug log
//     res.json({ model: modelId, output: text });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

app.post("/getResponse", async (req, res) => {
  try {
    const { modelId, prompt } = req.body;
    console.log("Received request:", { modelId, prompt });

    if (!modelId) return res.status(400).json({ error: "modelId required" });
    if (!prompt) return res.status(400).json({ error: "prompt required" });

    const model = getModel(modelId);
    console.log("Using model:", modelId);
    console.log("model:", model);

    // ✅ Correct AI SDK call
    const { text, finishReason, usage } = await generateText({
      model,
      prompt,
    });

    console.log("Generated text:", { text, finishReason, usage });
    res.json({ content: text, finishReason, usage });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ 4. Start server
app.listen(3000, () => {
  console.log("🚀 Server is running on http://localhost:3000");
});

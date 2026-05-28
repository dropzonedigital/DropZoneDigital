import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Google GenAI SDK client helper
  let ai: GoogleGenAI | null = null;
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }

  // Interactive AI Assistant custom endpoint for DropZoneQuery requests
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required." });
      }

      if (!ai) {
        // Fallback for when the API key is not configured in sandbox secrets panels
        return res.json({
          text: `### DropZone Sandbox Assistant Mode 🚀\n\nHello! I am the **DropZoneDigital Labs Creative Director**. I am here to assist your virtual journey.\n\n* **Cinema Showcase**: Explore our premium African folktale compilations, Sci-Fi animations, and Motivating village legends in our **AI Cinema** player.\n* **Design Toolkit**: Sample original sound FX, LUT palettes, and Premiere video templates in our **Creator Marketplace**.\n* **The Vault Tiers**: Check options under our membership package structures.\n\n*(Note: To activate real-time generative responses from our live Gemini core, please specify a **GEMINI_API_KEY** via the Settings gear panel. Currently serving sandbox recommendations).*`
        });
      }

      const systemInstruction = `You are a helpful, professional, and highly creative AI Creative Advisor and Cinematic Mentor for DropZoneDigital Labs.
DropZoneDigital Labs is a pioneering platform dedicated to:
1. AI-powered cinematic storytelling.
2. Promoting rich African storytelling, heritage folktales, sci-fi adventures, village lore, animations, and motivational stories through modern tech tools.
3. Offering creator assets, templates, prompts, soundtracks, LUTs/presets, scripts, and voice packs via our Creator Marketplace.
4. Conducting innovative AI Experiments in "The Labs" (concept art previews, animate tests, before/after media enhancements).
5. Providing "The Vault" Premium Membership access tiers (Free, Pro Creator, Studio Access).

Your persona should be highly cinematic, inspiring, and structured. Speak eloquently about screenwriting, editing, African culture, digital workflows, and filmmaking tips. Keep responses compact, beautifully styled in Markdown with bulletin lists, and encouraging! Do not output code metadata logs or system internal jargon.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: message,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Internal server error in query." });
    }
  });

  // Serve static assets and mount Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production we serve static assets directly from the compiled /dist folder
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

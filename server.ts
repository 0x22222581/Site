import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));

  // Initialize Gemini AI
  // We use lazy initialization to fail fast on usage if the key is missing
  let ai: GoogleGenAI | null = null;
  function getAI() {
    if (!ai) {
      const apiKey = "AIzaSyAA8b84wnqklwiKl7LNItHiCs8S5oHVAXc" || process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is required");
      }
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return ai;
  }

  // API Routes
  app.post("/api/gemini/generate", async (req, res) => {
    try {
      const { prompt, systemInstruction, files } = req.body;
      const genAI = getAI();

      let parts: any[] = [];
      if (files && files.length > 0) {
        files.forEach((file: { mimeType: string; data: string }) => {
          parts.push({
            inlineData: {
              mimeType: file.mimeType,
              data: file.data, // this must be base64 data without prefix
            },
          });
        });
      }
      
      parts.push({ text: prompt });

      const response = await genAI.models.generateContent({
        model: "gemini-2.5-flash", 
        contents: { parts },
        config: {
          systemInstruction: systemInstruction || "You are an expert luxury real estate AI consultant.",
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini Generation Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

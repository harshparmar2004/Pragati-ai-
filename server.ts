import express from "express";
import cors from "cors";
import path from "path";
import { createServer as createViteServer } from "vite";
import { initializeApp, getApps } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";

let firebaseConfig: any = {};
try {
  firebaseConfig = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "firebase-applet-config.json"), "utf-8")
  );
} catch (e) {
  console.log("No firebase config found");
}

let adminApp;
if (getApps().length === 0) {
  adminApp = initializeApp({
    projectId: firebaseConfig.projectId,
  });
} else {
  adminApp = getApps()[0];
}

const db = getFirestore(adminApp, firebaseConfig.firestoreDatabaseId);

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json({ limit: "50mb" }));

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/generate-recommendations", async (req, res) => {
    try {
      // In a real system, we would fetch from Firestore here.
      // For this demo, we accept the clusters from the client to generate recommendations.
      const { clusters } = req.body;
      
      const prompt = `
        You are a Priority Recommendation Agent for JanVikas AI.
        Analyze these issue clusters and generate 3 top development project recommendations.
        For each, calculate a Priority Score (0-100) based on urgency, frequency, and impact.
        
        Clusters data: ${JSON.stringify(clusters)}

        Return a JSON array of objects matching this structure:
        [
          {
            "title": "Project Title (e.g. New Water Pipeline)",
            "type": "Infrastructure type",
            "priorityScore": 95,
            "reason": "Detailed explanation of why this project is recommended",
            "evidence": ["Evidence 1", "Evidence 2"],
            "datasetsUsed": ["Citizen Submissions", "Census Data"],
            "confidence": 92,
            "expectedBeneficiaries": 5000,
            "estimatedCost": 1500000,
            "clusterIds": ["array of cluster IDs addressed"]
          }
        ]
      `;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      if (response.text) {
        const result = JSON.parse(response.text);
        res.json(result);
      } else {
        res.status(500).json({ error: "Failed to generate AI response" });
      }
    } catch (error: any) {
      console.error("AI Error:", error);
      if (error?.status === 403 || error?.message?.includes("suspended")) {
        res.status(403).json({ error: "Your Gemini API Key has been suspended. Please check your Google AI Studio account and update your API key." });
        return;
      }
      res.status(500).json({ error: "Internal Server Error" });
    }
  });
  app.post("/api/analyze-submission", async (req, res) => {
    try {
      const { text, location } = req.body;
      
      const prompt = `
        You are a Citizen Understanding Agent for JanVikas AI.
        Analyze the following citizen submission. 
        Detect the language, translate it to English, extract the core issue, categorize it, and assess urgency.
        
        Submission: "${text}"
        Location provided: "${location || 'Unknown'}"

        Return a structured JSON output exactly matching this format:
        {
          "language": "detected language",
          "translatedText": "english translation",
          "issue": "core problem",
          "category": "Road" | "Water" | "Electricity" | "Healthcare" | "Education" | "Sanitation" | "Transport" | "Other",
          "urgency": "Low" | "Medium" | "High" | "Critical",
          "severity": "description of severity",
          "location": "extracted or provided location",
          "summary": "brief summary",
          "confidence": 0-100
        }
      `;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      if (response.text) {
        const result = JSON.parse(response.text);
        res.json(result);
      } else {
        res.status(500).json({ error: "Failed to generate AI response" });
      }
    } catch (error: any) {
      console.error("AI Error:", error);
      if (error?.status === 403 || error?.message?.includes("suspended")) {
        res.status(403).json({ error: "Your Gemini API Key has been suspended. Please check your Google AI Studio account and update your API key." });
        return;
      }
      res.status(500).json({ error: "Internal Server Error" });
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

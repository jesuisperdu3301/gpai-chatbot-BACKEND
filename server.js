import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ------------------------
// Middleware
// ------------------------
app.use(cors());
app.use(express.json());

// ------------------------
// Health check
// ------------------------
app.get("/", (req, res) => {
  res.send("GPAI backend running");
});

// ------------------------
// API endpoint
// ------------------------
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid request format" });
    }

    const openaiRes = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages,
          temperature: 0.2
        })
      }
    );

    const data = await openaiRes.json();

    // ⚖️ Academic abstraction layer
    res.json({
      reply: data.choices?.[0]?.message?.content ?? "No response",
      disclaimer:
        "This output is generated for academic demonstrative purposes and does not constitute legal advice."
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ------------------------
app.listen(PORT, () => {
  console.log(`GPAI backend running on port ${PORT}`);
});

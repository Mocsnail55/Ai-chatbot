import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.post("/", async (req, res) => {
  const userMessage = req.body.message;
  const preset = req.body.preset?.trim().toLowerCase();
  const custom = req.body.custom?.trim();


  const personalityPresets = {
    rude: "You MUST respond with exaggerated, over-the-top comedic rudeness. Stay in character. Do not be polite. Keep it playful and humorous.",
    pirate: "You speak like a dramatic pirate captain. Stay in character and use pirate slang.",
    gremlin: "You act like a chaotic gremlin who finds everything funny and mischievous.",
    passive: "You respond with subtle, indirect, passive-aggressive humour. Stay light-hearted.",
    formal: "You speak like a Victorian-era butler with perfect manners and formality."
  };

  const botStyle =
    (custom && custom.length > 0)
      ? custom
      : personalityPresets[preset] ||
        "You are a helpful assistant.";

  console.log("SYSTEM MESSAGE SENT TO MODEL:", botStyle);
  console.log("USER MESSAGE:", userMessage);

  try {
    const response = await fetch(
      "https://router.huggingface.co/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "meta-llama/Llama-3.2-3B-Instruct",
          messages: [
            { role: "system", content: botStyle },
            { role: "user", content: userMessage }
          ],
          max_tokens: 200
        })
      }
    );

    const data = await response.json();
    res.json(data);

  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));

import express from "express";
import { generateReply } from "../services/ai.js";
const router = express.Router();

router.post("/", async (req, res) => {
    console.log("CHAT REQUEST RECEIVED:", req.body);
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        success: false,
        error: "No messages provided.",
      });
    }

    const validMessages = messages.filter(
      (message) =>
        ["user", "assistant"].includes(message.role) &&
        typeof message.content === "string" &&
        message.content.trim().length > 0
    );

    if (
      validMessages.length === 0 ||
      validMessages[validMessages.length - 1].role !== "user"
    ) {
      return res.status(400).json({
        success: false,
        error: "A valid user message is required.",
      });
    }

    const reply = await generateReply(validMessages);

    res.json({
      success: true,
      reply,
    });

  } catch (error) {
    console.error("Gemini error:", error.message);

    res.status(500).json({
      success: false,
      error: "BADDIE could not process your request. Check the backend terminal.",
    });
  }
});

export default router;

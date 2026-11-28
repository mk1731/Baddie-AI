
import "dotenv/config";
import express from "express";
import cors from "cors";
import chatRouter from "./routes/chat.js";

const app = express();
const PORT = process.env.PORT || 3001;

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY missing. Check root .env");
  process.exit(1);
}

app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "BADDIE AI backend is online.",
  });
});

app.use("/api/chat", chatRouter);

app.listen(PORT, () => {
  console.log("BADDIE AI BRAIN ONLINE");
  console.log(`Server: http://localhost:${PORT}`);
});

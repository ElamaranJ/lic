import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();
//console.log(process.env.GEMINI_API_KEY);
const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent(message);
    const response = result.response.text();

    res.json({
      reply: response,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to generate response",
    });
  }
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
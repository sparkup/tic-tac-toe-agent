import express from "express";
import cors from "cors";
import { evaluateBoard, findBestMove } from "./ai.js";

const app = express();
const PORT = process.env.PORT || 8080;
const ALLOWED_ORIGINS = (process.env.CORS_ORIGINS || "*")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(express.json());
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || ALLOWED_ORIGINS.includes("*")) {
        return callback(null, true);
      }
      if (ALLOWED_ORIGINS.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
  })
);

app.get("/api/v1/healthcheck", (req, res) => {
  res.json({ status: "ok", environment: process.env.NODE_ENV || "development" });
});

app.post("/api/v1/move", (req, res) => {
  const { board, aiMark = "O", humanMark = "X" } = req.body || {};

  if (!Array.isArray(board) || board.length !== 9) {
    return res.status(400).json({ error: "Board must be an array of length 9." });
  }

  const sanitizedBoard = board.map((cell) =>
    cell === "X" || cell === "O" ? cell : null
  );

  const evaluation = evaluateBoard(sanitizedBoard);
  if (evaluation.winner) {
    return res.json({
      move: null,
      evaluation,
      note: "Game already finished."
    });
  }

  const bestMove = findBestMove([...sanitizedBoard], aiMark, humanMark);

  return res.json({
    move: bestMove.index,
    score: bestMove.score,
    evaluation: evaluateBoard(sanitizedBoard)
  });
});

app.listen(PORT, () => {
  console.log(`Tic Tac Toe Agent API running on port ${PORT}`);
});

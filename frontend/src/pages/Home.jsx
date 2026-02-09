import React from "react";
import heroSquare from "../assets/tic-tac-toe-square.png";

export default function HomePage() {
  return (
    <main className="page ttt-page">
      <div className="container app-container py-4">
        <div className="content-surface">
          <div className="d-flex flex-column flex-md-row align-items-start gap-4">
            <div className="ttt-hero-avatar">
              <img src={heroSquare} alt="Tic Tac Toe board" />
            </div>
            <div className="flex-grow-1">
              <h2 className="mb-2">Tic Tac Toe Agent</h2>
              <p className="text-muted-72 mb-2">
                Welcome to the <strong>Tic Tac Toe Agent</strong> demo. This is
                a simple, deterministic study case (no AI, no machine learning)
                that compares classic Tic Tac Toe with the vanishing variant.
              </p>
              <p className="text-muted-72 mb-2">
                With the same minimax algorithm, classic Tic Tac Toe is
                unbeatable, but the vanishing rules add enough complexity that
                the human gains an advantage. This is a practical reminder that
                the right solution depends on the problem: don’t reach for ML
                when a clean algorithm is a better fit, but be ready to evolve
                toward ML/AI as variability and complexity grow (think NLP or
                massive state spaces like Go).
              </p>
              <p className="text-muted-72 mb-2">
                This study case is part of a broader set of deterministic agent
                projects on GitHub:{" "}
                <a
                  href="https://github.com/stars/sparkup/lists/deterministic-agents"
                  target="_blank"
                  rel="noreferrer"
                >
                  Deterministic Agents
                </a>
                .
              </p>
              <p className="small fst-italic text-muted-72 mb-0">
                <strong>Technical note:</strong> the frontend is React + Vite and
                the backend is Node/Express. The agent uses a deterministic
                minimax search on CPU.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

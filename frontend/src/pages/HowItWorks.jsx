import React from "react";

export default function HowItWorksPage() {
  return (
    <main className="page ttt-page">
      <div className="container app-container py-4">
        <div className="content-surface">
          <div className="mb-4">
            <h2 className="mb-2">How it works</h2>
            <p className="text-muted-72 mb-2">
              This demo intentionally avoids large language models. It is a
              deterministic study case that compares classic Tic Tac Toe with
              the vanishing variant using the same minimax algorithm. You can
              play either ruleset to see how complexity changes outcomes.
            </p>
            <p className="text-muted-72 mb-2">
              It also belongs to a broader GitHub collection of deterministic
              agent projects:{" "}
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
              <strong>Key idea:</strong> use the simplest technology that fits
              the business need. Deterministic search is ideal for small, fully
              defined problems, and ML/AI becomes relevant as variability and
              complexity grow.
            </p>
          </div>

          <hr />
          <h3>Minimax in practice</h3>
          <p className="text-muted-72">
            Minimax enumerates all legal moves, simulates opponent responses,
            and assigns a score to each terminal state (win, draw, loss). The
            agent chooses the move that maximizes its outcome while assuming
            the opponent plays optimally.
          </p>
          <ul className="ttt-list text-muted-72">
            <li>Game tree depth is small (9 moves max).</li>
            <li>Evaluation is exact, not probabilistic.</li>
            <li>Results are deterministic and reproducible.</li>
          </ul>

          <hr />
          <h3>Traditional vs vanishing</h3>
          <p className="text-muted-72">
            Traditional Tic Tac Toe keeps all marks on the board. The vanishing
            variant limits each player to three marks: when a player places a
            fourth mark, their oldest mark fades and is removed. This creates
            a longer, more dynamic game. With the same algorithm, the classic
            version is unbeatable, but the vanishing rules reduce the advantage
            of a deterministic strategy and make it easier for a human to win.
          </p>

          <hr />
          <h3>Why not an LLM?</h3>
          <p className="text-muted-72">
            LLMs shine when the problem is ambiguous, language-driven, or
            requires flexible decision-making. For classic Tic Tac Toe, they
            add cost and latency without improving quality. As problem spaces
            expand (e.g., natural language interaction or massive state spaces
            like Go), ML/AI becomes more appropriate than pure determinism.
          </p>

          <hr />
          <h3>System flow</h3>
          <p className="text-muted-72">
            The <code>React</code> UI posts the board state to the{" "}
            <code>Node/Express</code> API. The API runs a{" "}
            <code>minimax</code> search, returns the optimal move, and the UI
            updates immediately. No external services or API keys are required.
          </p>
        </div>
      </div>
    </main>
  );
}

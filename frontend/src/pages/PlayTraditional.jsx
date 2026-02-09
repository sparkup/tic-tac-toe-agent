import React from "react";

export default function PlayTraditionalPage({
  board,
  status,
  isThinking,
  evaluation,
  history,
  onMove,
  onReset,
  onToggleStarter
}) {
  return (
    <main className="page ttt-page">
      <div className="container app-container py-4">
        <div className="content-surface">
          <div className="mb-4">
            <h2 className="mb-2">Play Tic Tac Toe</h2>
            <p className="text-muted-72 mb-2">
              Use the interactive board to play against a deterministic minimax
              agent. The backend evaluates the optimal move on every turn, so
              the agent never blunders.
            </p>
            <p className="small fst-italic text-muted-72 mb-0">
              <strong>Technical note:</strong> the frontend is React + Vite and
              the backend is Node/Express. The AI is a pure minimax search with
              perfect play on CPU.
            </p>
          </div>

          <div className="row g-4 align-items-start">
            <div className="col-12 col-lg-6">
              <div className="ttt-status">{status}</div>
              <div className="ttt-board">
                {board.map((cell, index) => {
                  const isWinning = evaluation.line.includes(index);
                  const winningClass =
                    isWinning && evaluation.winner
                      ? `is-winning-${evaluation.winner}`
                      : "";
                  return (
                    <button
                      key={index}
                      className={`ttt-cell ${cell ? `is-${cell}` : ""} ${
                        cell ? "is-filled" : ""
                      } ${isWinning ? "is-winning" : ""} ${winningClass}`}
                      onClick={() => onMove(index)}
                      disabled={isThinking || Boolean(evaluation.winner)}
                      aria-label={`Cell ${index + 1}`}
                    >
                      {cell}
                    </button>
                  );
                })}
              </div>
              <div className="ttt-actions">
                <button className="btn btn--default" onClick={onReset}>
                  Reset Board
                </button>
                <button className="btn btn--dark" onClick={onToggleStarter}>
                  Switch players
                </button>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <h3 className="mb-3">Move history</h3>
              {history.length === 0 ? (
                <p className="text-muted-72">No moves yet.</p>
              ) : (
                <ol className="text-muted-72">
                  {history.map((move, idx) => (
                    <li key={`${move.player}-${idx}`}>
                      {move.player} to cell {move.index + 1}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      </div>

    </main>
  );
}

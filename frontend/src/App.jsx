import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import HowItWorksPage from "./pages/HowItWorks.jsx";
import HomePage from "./pages/Home.jsx";
import PlayTraditionalPage from "./pages/PlayTraditional.jsx";
import PlayVanishingPage from "./pages/PlayVanishing.jsx";

const EMPTY_BOARD = Array(9).fill(null);
const STATIC_BASE =
  (typeof window !== "undefined" && window.__SPARKUP_STATIC_BASE__) ||
  (typeof window !== "undefined" &&
  (window.location.hostname.endsWith(".local") ||
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1")
    ? "http://static.sparkup.local"
    : "https://static.sparkup.dev");
const DEFAULT_API =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== "undefined"
    ? window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1"
      ? "http://localhost:8080"
      : `${window.location.protocol}//api-${window.location.hostname}`
    : "http://localhost:8080");
const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function evaluateBoard(board) {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  if (board.every(Boolean)) {
    return { winner: "draw", line: [] };
  }
  return { winner: null, line: [] };
}

function RouteResetter({ onReset }) {
  const location = useLocation();
  const onResetRef = useRef(onReset);
  useEffect(() => {
    onResetRef.current = onReset;
  }, [onReset]);
  useEffect(() => {
    onResetRef.current(location.pathname);
  }, [location.pathname]);
  return null;
}

export default function App() {
  const [board, setBoard] = useState(EMPTY_BOARD);
  const [status, setStatus] = useState("Your move. You play X.");
  const [isThinking, setIsThinking] = useState(false);
  const [history, setHistory] = useState([]);
  const [fadingIndex, setFadingIndex] = useState(null);
  const [xQueue, setXQueue] = useState([]);
  const [oQueue, setOQueue] = useState([]);
  const [playerStarts, setPlayerStarts] = useState(true);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const fadeTimeoutsRef = useRef([]);

  const evaluation = useMemo(() => evaluateBoard(board), [board]);

  async function requestAIMove(nextBoard) {
    setIsThinking(true);
    try {
      const response = await fetch(`${DEFAULT_API}/api/v1/move`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ board: nextBoard })
      });

      if (!response.ok) {
        throw new Error("AI request failed");
      }

      const data = await response.json();
      if (data.move === null || data.move === undefined) {
        setStatus("The game is already complete.");
        return nextBoard;
      }

      const updated = [...nextBoard];
      updated[data.move] = "O";
      return updated;
    } finally {
      setIsThinking(false);
    }
  }

  async function handleMove(index) {
    if (isThinking || evaluation.winner || board[index] || !isPlayerTurn) {
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = "X";
    setBoard(nextBoard);
    setHistory((prev) => [...prev, { player: "X", index }]);

    const afterPlayerEval = evaluateBoard(nextBoard);
    if (afterPlayerEval.winner) {
      setStatus(afterPlayerEval.winner === "draw" ? "Draw game." : "You win!");
      setIsPlayerTurn(false);
      return;
    }

    setStatus("Agent is thinking...");
    setIsPlayerTurn(false);
    const aiBoard = await requestAIMove(nextBoard);
    setBoard(aiBoard);

    const aiEval = evaluateBoard(aiBoard);
    if (aiEval.winner) {
      setStatus(aiEval.winner === "draw" ? "Draw game." : "Agent wins.");
      setIsPlayerTurn(false);
    } else {
      setStatus("Your move. You play X.");
      setIsPlayerTurn(true);
    }

    const aiMoveIndex = aiBoard.findIndex(
      (value, idx) => value === "O" && nextBoard[idx] !== "O"
    );
    if (aiMoveIndex >= 0) {
      setHistory((prev) => [...prev, { player: "O", index: aiMoveIndex }]);
    }
  }

  const clearFadeTimeouts = useCallback(() => {
    fadeTimeoutsRef.current.forEach((timeoutId) => {
      window.clearTimeout(timeoutId);
    });
    fadeTimeoutsRef.current = [];
  }, []);

  const resetGame = useCallback(() => {
    clearFadeTimeouts();
    setBoard(EMPTY_BOARD);
    setStatus(playerStarts ? "Your move. You play X." : "Agent starts...");
    setIsPlayerTurn(playerStarts);
    setHistory([]);
    setFadingIndex(null);
    setXQueue([]);
    setOQueue([]);
    setIsThinking(false);
  }, [clearFadeTimeouts, playerStarts]);

  const resetTraditional = useCallback(async () => {
    resetGame();
    if (!playerStarts) {
      await startAgentMove(EMPTY_BOARD);
    }
  }, [playerStarts, resetGame, startAgentMove]);

  const resetVanishing = useCallback(async () => {
    resetGame();
    if (!playerStarts) {
      await startAgentMove(EMPTY_BOARD, { isVanishing: true });
    }
  }, [playerStarts, resetGame, startAgentMove]);

  async function startAgentMove(seedBoard, { isVanishing = false } = {}) {
    setIsThinking(true);
    setIsPlayerTurn(false);
    try {
      const normalizedSeed =
        Array.isArray(seedBoard) && seedBoard.length === 9
          ? seedBoard
          : EMPTY_BOARD;
      const aiBoard = await requestAIMove(normalizedSeed);
      setBoard(aiBoard);
      const aiMoveIndex = aiBoard.findIndex(
        (value, idx) => value === "O" && normalizedSeed[idx] !== "O"
      );
      const aiEval = evaluateBoard(aiBoard);
      if (aiMoveIndex >= 0) {
        if (isVanishing) {
          applyVanishingMove(
            aiBoard,
            "O",
            aiMoveIndex,
            oQueue,
            setOQueue,
            Boolean(aiEval.winner)
          );
        }
        setHistory((prev) => [...prev, { player: "O", index: aiMoveIndex }]);
      }
      if (aiEval.winner) {
        setStatus(aiEval.winner === "draw" ? "Draw game." : "Agent wins.");
        setIsPlayerTurn(false);
      } else {
        setStatus("Your move. You play X.");
        setIsPlayerTurn(true);
      }
    } finally {
      setIsThinking(false);
    }
  }

  async function toggleStarter(mode = "traditional") {
    const nextPlayerStarts = !playerStarts;
    setPlayerStarts(nextPlayerStarts);
    setBoard(EMPTY_BOARD);
    setHistory([]);
    setFadingIndex(null);
    setXQueue([]);
    setOQueue([]);
    if (nextPlayerStarts) {
      setStatus("Your move. You play X.");
      setIsPlayerTurn(true);
      return;
    }
    setStatus("Agent starts...");
    setIsPlayerTurn(false);
    await startAgentMove(EMPTY_BOARD, {
      isVanishing: mode === "vanishing"
    });
  }

  function applyVanishingMove(nextBoard, mark, index, queue, setQueue, freeze) {
    const updatedQueue = [...queue, index];
    let nextFading = null;

    if (updatedQueue.length > 3 && !freeze) {
      const oldestIndex = updatedQueue.shift();
      nextFading = oldestIndex;
      setFadingIndex(oldestIndex);
      const timeoutId = window.setTimeout(() => {
        setBoard((prev) => {
          if (prev[oldestIndex] !== mark) return prev;
          const cleared = [...prev];
          cleared[oldestIndex] = null;
          return cleared;
        });
        setFadingIndex((current) =>
          current === oldestIndex ? null : current
        );
      }, 700);
      fadeTimeoutsRef.current.push(timeoutId);
    }

    setQueue(updatedQueue);
    return nextFading;
  }

  async function handleVanishingMove(index) {
    if (isThinking || evaluation.winner || board[index] || !isPlayerTurn) {
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = "X";
    const afterPlayerEval = evaluateBoard(nextBoard);
    setBoard(nextBoard);
    setHistory((prev) => [...prev, { player: "X", index }]);
    applyVanishingMove(
      nextBoard,
      "X",
      index,
      xQueue,
      setXQueue,
      Boolean(afterPlayerEval.winner)
    );

    if (afterPlayerEval.winner) {
      setStatus(afterPlayerEval.winner === "draw" ? "Draw game." : "You win!");
      setFadingIndex(null);
      setIsPlayerTurn(false);
      return;
    }

    setStatus("Agent is thinking...");
    setIsPlayerTurn(false);
    const aiBoard = await requestAIMove(nextBoard);
    setBoard(aiBoard);

    const aiMoveIndex = aiBoard.findIndex(
      (value, idx) => value === "O" && nextBoard[idx] !== "O"
    );
    if (aiMoveIndex >= 0) {
      const aiEval = evaluateBoard(aiBoard);
      applyVanishingMove(
        aiBoard,
        "O",
        aiMoveIndex,
        oQueue,
        setOQueue,
        Boolean(aiEval.winner)
      );
      setHistory((prev) => [...prev, { player: "O", index: aiMoveIndex }]);
    }

    const aiEval = evaluateBoard(aiBoard);
    if (aiEval.winner) {
      setStatus(aiEval.winner === "draw" ? "Draw game." : "Agent wins.");
      setFadingIndex(null);
      setIsPlayerTurn(false);
    } else {
      setStatus("Your move. You play X.");
      setIsPlayerTurn(true);
    }
  }

  const portfolioUrl =
    typeof window !== "undefined" &&
    (window.location.hostname.endsWith(".local") ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1")
      ? `${window.location.protocol}//www.sparkup.local`
      : "https://www.sparkup.dev";

  const handleRouteReset = useCallback(
    (pathname) => {
      if (pathname === "/play-vanishing") {
        resetVanishing();
        return;
      }
      if (pathname === "/play-traditional") {
        resetTraditional();
        return;
      }
      resetGame();
    },
    [resetGame, resetTraditional, resetVanishing]
  );

  return (
    <BrowserRouter>
      <div>
        <RouteResetter onReset={handleRouteReset} />
        <Header staticBase={STATIC_BASE} portfolioUrl={portfolioUrl} />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/play-traditional"
            element={
              <PlayTraditionalPage
                board={board}
                status={status}
                isThinking={isThinking}
                evaluation={evaluation}
                history={history}
                onMove={handleMove}
                onReset={resetTraditional}
                onToggleStarter={() => toggleStarter("traditional")}
              />
            }
          />
          <Route
            path="/play-vanishing"
            element={
              <PlayVanishingPage
                board={board}
                fadingIndex={fadingIndex}
                status={status}
                isThinking={isThinking}
                evaluation={evaluation}
                history={history}
                onMove={handleVanishingMove}
                onReset={resetVanishing}
                onToggleStarter={() => toggleStarter("vanishing")}
              />
            }
          />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

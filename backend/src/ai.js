const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

export function evaluateBoard(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }

  if (board.every((cell) => cell)) {
    return { winner: "draw", line: [] };
  }

  return { winner: null, line: [] };
}

function minimax(board, depth, isMaximizing, aiMark, humanMark) {
  const { winner } = evaluateBoard(board);
  if (winner === aiMark) return 10 - depth;
  if (winner === humanMark) return depth - 10;
  if (winner === "draw") return 0;

  const availableMoves = board
    .map((cell, index) => (cell ? null : index))
    .filter((index) => index !== null);

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (const move of availableMoves) {
      board[move] = aiMark;
      const score = minimax(board, depth + 1, false, aiMark, humanMark);
      board[move] = null;
      bestScore = Math.max(bestScore, score);
    }
    return bestScore;
  }

  let bestScore = Infinity;
  for (const move of availableMoves) {
    board[move] = humanMark;
    const score = minimax(board, depth + 1, true, aiMark, humanMark);
    board[move] = null;
    bestScore = Math.min(bestScore, score);
  }
  return bestScore;
}

export function findBestMove(board, aiMark = "O", humanMark = "X") {
  const availableMoves = board
    .map((cell, index) => (cell ? null : index))
    .filter((index) => index !== null);

  if (availableMoves.length === 0) {
    return { index: null, score: 0 };
  }

  let bestScore = -Infinity;
  let bestMove = availableMoves[0];

  for (const move of availableMoves) {
    board[move] = aiMark;
    const score = minimax(board, 0, false, aiMark, humanMark);
    board[move] = null;
    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return { index: bestMove, score: bestScore };
}

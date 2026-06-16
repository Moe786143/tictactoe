// All game actions
export const ACTIONS = {
  MAKE_MOVE: 'MAKE_MOVE',
  RESET: 'RESET',
  TICK: 'TICK',
};

// Win combinations (rows, columns, diagonals)
const WIN_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],             // diagonals
];

function checkWinner(board) {
  for (const [a, b, c] of WIN_COMBOS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function checkDraw(board) {
  return board.every((cell) => cell !== null);
}

export const initialState = {
  board: Array(9).fill(null),
  currentPlayer: 'X',
  winner: null,
  isDraw: false,
  scores: { X: 0, O: 0, draws: 0 },
  timeLeft: 10,
};

export function gameReducer(state, action) {
  switch (action.type) {

    case ACTIONS.MAKE_MOVE: {
      const { index } = action.payload;

      // Ignore if cell taken, game over, or time ran out
      if (
        state.board[index] ||
        state.winner ||
        state.isDraw
      ) return state;

      const newBoard = [...state.board];
      newBoard[index] = state.currentPlayer;

      const winner = checkWinner(newBoard);
      const isDraw = !winner && checkDraw(newBoard);

      const newScores = { ...state.scores };
      if (winner) newScores[winner] += 1;
      if (isDraw) newScores.draws += 1;

      return {
        ...state,
        board: newBoard,
        currentPlayer: state.currentPlayer === 'X' ? 'O' : 'X',
        winner,
        isDraw,
        scores: newScores,
        timeLeft: 10,
      };
    }

    case ACTIONS.RESET: {
      return {
        ...initialState,
        scores: state.scores, // keep scores across games
      };
    }

    case ACTIONS.TICK: {
      if (state.winner || state.isDraw) return state;

      if (state.timeLeft <= 1) {
        // Time ran out — switch player
        return {
          ...state,
          currentPlayer: state.currentPlayer === 'X' ? 'O' : 'X',
          timeLeft: 10,
        };
      }

      return {
        ...state,
        timeLeft: state.timeLeft - 1,
      };
    }

    default:
      return state;
  }
}
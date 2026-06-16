import { useReducer, useEffect } from 'react';
import { gameReducer, initialState, ACTIONS } from './gameReducer';
import Board from './Board';
import Scoreboard from './Scoreboard';
import Timer from './Timer';
import './App.css';

// Get winning squares for highlighting
const WIN_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function getWinningSquares(board, winner) {
  if (!winner) return [];
  for (const combo of WIN_COMBOS) {
    const [a, b, c] = combo;
    if (board[a] === winner && board[b] === winner && board[c] === winner) {
      return combo;
    }
  }
  return [];
}

function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const { board, currentPlayer, winner, isDraw, scores, timeLeft } = state;

  // Turn timer
  useEffect(() => {
    if (winner || isDraw) return;
    const timer = setInterval(() => {
      dispatch({ type: ACTIONS.TICK });
    }, 1000);
    return () => clearInterval(timer);
  }, [winner, isDraw, currentPlayer]);

  function handleMove(index) {
    dispatch({ type: ACTIONS.MAKE_MOVE, payload: { index } });
  }

  function handleReset() {
    dispatch({ type: ACTIONS.RESET });
  }

  const winningSquares = getWinningSquares(board, winner);

  let status;
  if (winner) {
    status = `Winner: ${winner} 🎉`;
  } else if (isDraw) {
    status = "It's a Draw! 🤝";
  } else {
    status = `Next Player: ${currentPlayer}`;
  }

  return (
    <div className="app">
      <h1 className="title">Tic Tac Toe</h1>

      <Scoreboard scores={scores} />

      <div className="game">
        <div className={`status ${winner ? 'winner' : ''} ${isDraw ? 'draw' : ''}`}>
          {status}
        </div>

        {!winner && !isDraw && (
          <Timer timeLeft={timeLeft} />
        )}

        <Board
          board={board}
          onMove={handleMove}
          winningSquares={winningSquares}
        />

        <button className="reset-btn" onClick={handleReset}>
          Restart Game
        </button>
      </div>
    </div>
  );
}

export default App;
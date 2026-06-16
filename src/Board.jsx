function Square({ value, onClick, isWinning }) {
  return (
    <button
      className={`square ${value ? 'filled' : 'empty'} ${isWinning ? 'winning' : ''}`}
      onClick={onClick}
    >
      {value}
    </button>
  );
}

function Board({ board, onMove, winningSquares }) {
  return (
    <div className="board">
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onMove(index)}
          isWinning={winningSquares.includes(index)}
        />
      ))}
    </div>
  );
}

export default Board;
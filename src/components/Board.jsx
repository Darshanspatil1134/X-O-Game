import React, { useEffect, useState } from 'react';
import Square from './Square';

function Board() {
  const [squares, setSquares] = useState(() => {
    const saved = localStorage.getItem('squares');
    return saved ? JSON.parse(saved) : Array(9).fill(null);
  });

  const [isXTurn, setIsXTurn] = useState(() => {
    const savedTurn = localStorage.getItem('isXTurn');
    return savedTurn ? JSON.parse(savedTurn) : true;
  });

  useEffect(() => {
    localStorage.setItem('squares', JSON.stringify(squares));
    localStorage.setItem('isXTurn', JSON.stringify(isXTurn));
  }, [squares, isXTurn]);

  const handleClick = (index) => {
    if (squares[index] || calculateWinner(squares)) return;

    const nextSquares = [...squares];
    nextSquares[index] = isXTurn ? 'X' : 'O';
    setSquares(nextSquares);
    setIsXTurn(!isXTurn);
  };

  const winner = calculateWinner(squares);
  const status = winner
    ? `🎉 Winner: ${winner}`
    : squares.every(Boolean)
    ? "🤝 It's a Draw!"
    : `Next Turn: ${isXTurn ? 'X' : 'O'}`;

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setIsXTurn(true);
  };

  return (
    <div>
      <div className="status">{status}</div>
      {[0, 3, 6].map((row) => (
        <div className="board-row" key={row}>
          {[0, 1, 2].map((col) => {
            const idx = row + col;
            return (
              <Square
                key={idx}
                value={squares[idx]}
                onClick={() => handleClick(idx)}
              />
            );
          })}
        </div>
      ))}
      <br />
      {(winner || squares.every(Boolean)) && (
        <button className="toggle-btn" onClick={resetGame}>
          🔄 Restart Game
        </button>
      )}
    </div>
  );
}

function calculateWinner(sq) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let [a, b, c] of lines) {
    if (sq[a] && sq[a] === sq[b] && sq[a] === sq[c]) return sq[a];
  }
  return null;
}

export default Board;
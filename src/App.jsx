import React, { useState } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isX, setIsX] = useState(true);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isX ? "X" : "O";
    setBoard(newBoard);
    setIsX(!isX);
  };

  const checkWinner = (b) => {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];

    for (let line of lines) {
      const [a,b1,c] = line;
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        return b[a];
      }
    }
    return null;
  };

  const winner = checkWinner(board);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsX(true);
  };

  return (
    <div className="container">
      <h1>Tic Tac Toe</h1>

      <div className="board">
        {board.map((val, i) => (
          <button key={i} onClick={() => handleClick(i)}>
            {val}
          </button>
        ))}
      </div>

      <h2>
        {winner ? `Winner: ${winner}` : `Turn: ${isX ? "X" : "O"}`}
      </h2>

      <button className="reset" onClick={resetGame}>
        Restart Game
      </button>
    </div>
  );
}

export default App;
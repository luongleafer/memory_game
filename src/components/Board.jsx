import Card from "./Card";
import "./Board.css";
import { useState } from "react";

function shuffleArray(array) {
  if (array instanceof Array) {
    let ret_array = array.slice();
    for (let i = ret_array.length - 1; i > 0; i--) {
      let random_index = Math.floor(Math.random() * (i + 1));
      let temp = ret_array[i];
      ret_array[i] = ret_array[random_index];
      ret_array[random_index] = temp;
    }
    return ret_array;
  }
}

function createBoard(x, y) {
  let board_contents = [];
  for (let i = 0; i < x; i++) {
    for (let j = 0; j < y; j++) {
      board_contents.push(i * y + j);
    }
  }

  return board_contents;
}

function Board({ x, y, content, onCardSelected }) {
  console.log(`Content: `);
  console.log(content);
  const [board, setBoard] = useState(createBoard(x, y));

  if (board && board.length !== x * y) {
    setBoard(createBoard(x, y));
    return <></>;
  }
  console.log(`Board: ${board}`);

  function shuffleBoard() {
    setBoard(shuffleArray(board));
  }
  return (
    <div
      id="game_board"
      style={{
        gridTemplateRows: `repeat(${x}, 1fr)`,
        gridTemplateColumns: `repeat(${y}, 1fr)`,
      }}
    >
      {board.map((index) => (
        <Card
          key={`c_${content[index].id}`}
          content={content[index].content}
          onClick={() => {
            onCardSelected(content[index].id);
            shuffleBoard();
          }}
        ></Card>
      ))}
    </div>
  );
}

export default Board;

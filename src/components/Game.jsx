import { useState } from "react";
import Board from "./Board";

function randomCharacter() {
  return String.fromCharCode(
    "a".charCodeAt(0) + Math.floor(Math.random() * 26),
  );
}

function generateContent(num) {
  let content = [];
  for (let i = 0; i < num; i++) {
    while (true) {
      let rc = randomCharacter();
      if (content.every((el) => el.content !== rc)) {
        content.push({ id: i, content: rc });
        break;
      }
    }
  }
  return content;
}

function Game() {
  const [chosenCards, setChosenCards] = useState([]);
  const [currentScore, setCurrentScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const [boardSize, setBoardSize] = useState({ height: 3, width: 5 });

  const [content, setContent] = useState(
    generateContent(boardSize.height * boardSize.width),
  );

  function saveScore() {
    setChosenCards([]);
    setCurrentScore(0);
    if (currentScore > highScore) {
      setHighScore(currentScore);
    }
    setContent(generateContent(boardSize.height * boardSize.width));
  }

  function addChosenCard(value) {
    if (chosenCards.includes(value)) {
      saveScore();
    } else {
      setChosenCards([...chosenCards, value]);
      setCurrentScore(currentScore + 1);
    }
  }

  return (
    <div id="game">
      <p>Current score: {currentScore}</p>
      <p>High score: {highScore}</p>

      <label htmlFor="board_height">Board height:</label>
      <select
        name="height"
        id="board_height"
        onChange={(e) => {
          setBoardSize({ ...boardSize, height: Number(e.target.value) });
          setContent(generateContent(boardSize.width * Number(e.target.value)));
          saveScore();
        }}
        defaultValue={boardSize.height}
      >
        {Array(5)
          .fill(0)
          .map((_, index) => (
            <option value={index + 1} key={index + 1}>
              {index + 1}
            </option>
          ))}
      </select>
      <br />

      <label htmlFor="board_width">Board width:</label>
      <select
        name="width"
        id="board_width"
        onChange={(e) => {
          setBoardSize({ ...boardSize, width: Number(e.target.value) });
          setContent(
            generateContent(boardSize.height * Number(e.target.value)),
          );
          saveScore();
        }}
        defaultValue={boardSize.width}
      >
        {Array(5)
          .fill(0)
          .map((_, index) => (
            <option value={index + 1} key={index + 1}>
              {index + 1}
            </option>
          ))}
      </select>
      <br />

      <Board
        x={boardSize.height}
        y={boardSize.width}
        content={content}
        onCardSelected={(value) => {
          console.log(value);
          addChosenCard(value);
        }}
      ></Board>
    </div>
  );
}

export default Game;

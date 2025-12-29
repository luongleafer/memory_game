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

function Game({ x, y }) {
  const [chosenCards, setChosenCards] = useState([]);
  const [currentScore, setCurrentScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const [content, setContent] = useState(generateContent(x * y));

  function addChosenCard(value) {
    if (chosenCards.includes(value)) {
      setChosenCards([]);
      setCurrentScore(0);
      if (currentScore > highScore) {
        setHighScore(currentScore);
      }
      setContent(generateContent(x * y));
    } else {
      setChosenCards([...chosenCards, value]);
      setCurrentScore(currentScore + 1);
    }
  }

  return (
    <div id="game">
      <p>Current score: {currentScore}</p>
      <p>High score: {highScore}</p>
      <Board
        x={x}
        y={y}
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

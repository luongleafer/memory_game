import Game from "./components/Game";

import "./App.css";

function App() {
  return (
    <>
      <h1>Memory game</h1>
      <p>A game to test your memory!</p>
      <p>The only rule is: Don't click on any card twice!</p>
      <Game x={3} y={5}></Game>
    </>
  );
}

export default App;

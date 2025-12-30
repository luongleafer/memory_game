import Game from "./components/Game";

import "./App.css";

function App() {
  return (
    <>
      <div id="desc">
        <h1>Memory game</h1>
        <p>A game to test your memory!</p>
        <p>The only rule is: Don't click on any card twice!</p>
      </div>
      <Game></Game>
    </>
  );
}

export default App;

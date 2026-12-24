import "./App.css";
import WelcomePage from "./components/WelcomePage";
import { useState } from "react";

function App() {
  const [region, setRegion] = useState("Kanto");
  const [level, setLevel] = useState("Easy");
  const [isGameStarted, setIsGameStarted] = useState(false);

  function changeRegion(region) {
    setRegion(region);
  }

  function changeLevel(level) {
    setLevel(level);
  }

  function changeIsGameStarted() {
    setIsGameStarted(!isGameStarted);
  }
  return (
    <div className="page-content">
      <header>Memory Card Game</header>
      {!isGameStarted && (
        <div className="welcome-page">
          <WelcomePage
            region={region}
            changeRegion={changeRegion}
            level={level}
            changeLevel={changeLevel}
            isGameStarted={isGameStarted}
            changeIsGameStarted={changeIsGameStarted}
          />
        </div>
      )}
    </div>
  );
}

export default App;

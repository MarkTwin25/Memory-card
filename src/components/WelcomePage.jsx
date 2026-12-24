import "../styles/WelcomePage.css";

export default function WelcomePage({
  region,
  changeRegion,
  level,
  changeLevel,
  isGameStarted,
  changeIsGameStarted,
}) {
  return (
    <>
      <div className={isGameStarted ? "container out" : "container"}>
        <div className="choose-region">
          <h2>Choose your region:</h2>
          <div className="regions">
            <div className="region">
              <div className="img-container">
                <img
                  className={region === "Kanto" ? "selected" : ""}
                  onClick={() => changeRegion("Kanto")}
                  src="src/assets/Kanto.jpg"
                  alt=""
                />
              </div>
              <p>Kanto</p>
            </div>
            <div className="region">
              <div className="img-container">
                <img
                  className={region === "Johto" ? "selected" : ""}
                  onClick={() => changeRegion("Johto")}
                  src="src/assets/Johto.jpg"
                  alt=""
                />
              </div>
              <p>Johto</p>
            </div>
            <div className="region">
              <div className="img-container">
                <img
                  className={region === "Hoenn" ? "selected" : ""}
                  onClick={() => changeRegion("Hoenn")}
                  src="src/assets/Hoenn.jpg"
                  alt=""
                />
              </div>
              <p>Hoenn</p>
            </div>
          </div>
        </div>
        <div className="choose-dificulty">
          <h2>Level</h2>
          <div className="levels">
            <div
              className={level === "Easy" ? "level selected" : "level"}
              onClick={() => changeLevel("Easy")}
            >
              Easy
            </div>
            <div
              className={level === "Medium" ? "level selected" : "level"}
              onClick={() => changeLevel("Medium")}
            >
              Medium
            </div>
            <div
              className={level === "Hard" ? "level selected" : "level"}
              onClick={() => changeLevel("Hard")}
            >
              Hard
            </div>
          </div>
        </div>
        <div className="start-game" onClick={() => changeIsGameStarted(true)}>
          Start Game
        </div>
      </div>
    </>
  );
}

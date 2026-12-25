import kanto from "../assets/Kanto.jpg";
import johto from "../assets/Johto.jpg";
import hoenn from "../assets/Hoenn.jpg";
import "../styles/WelcomePage.css";

export default function WelcomePage({
  region,
  changeRegion,
  level,
  changeLevel,
  changeIsGameStarted,
}) {
  return (
    <>
      <div className="container">
        <div className="choose-region">
          <h2>Choose your region:</h2>
          <div className="regions">
            <div className="region">
              <div className="img-container">
                <img
                  className={region === "Kanto" ? "selected" : ""}
                  onClick={() => changeRegion("Kanto")}
                  src={kanto}
                  alt="kanto"
                />
              </div>
              <p>Kanto</p>
            </div>
            <div className="region">
              <div className="img-container">
                <img
                  className={region === "Johto" ? "selected" : ""}
                  onClick={() => changeRegion("Johto")}
                  src={johto}
                  alt="johto"
                />
              </div>
              <p>Johto</p>
            </div>
            <div className="region">
              <div className="img-container">
                <img
                  className={region === "Hoenn" ? "selected" : ""}
                  onClick={() => changeRegion("Hoenn")}
                  src={hoenn}
                  alt="hoenn"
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

import "../styles/GameEnd.css";

export default function GameEnd({
  isWinner,
  numCards,
  record,
  score,
  cardsCollected,
  playAgain,
}) {
  return (
    <div className="game-end">
      <div className="container">
        <h1>{isWinner ? "You Won!" : "You Lose!"}</h1>
        <h2 className="messsage">
          {isWinner
            ? `You collected all ${numCards} cards!`
            : `You scored: ${score}`}
        </h2>
        <h3 className="max-score">{`High Score: ${record}`}</h3>
        <p>Cards You Collected:</p>
        <div className="cards-collected">
          {cardsCollected.map((card) => (
            <div className="card-collected" key={card.id}>
              <div className="card-container">
                <img src={card.img} alt="" />
              </div>
              <div className="num">#{card.id}</div>
            </div>
          ))}
        </div>
        <button className="play-again" onClick={() => playAgain()}>
          Play Again
        </button>
      </div>
    </div>
  );
}

import "../styles/Game.css";

export default function Game({ pokemons, pickCard }) {
  return (
    <div className="game container">
      <div className="cards">
        {pokemons.map((pokemon) => (
          <div
            className="card"
            key={pokemon.id}
            onClick={() => pickCard(pokemon.id, pokemon.img)}
          >
            <div className="card-container">
              <img src={pokemon.img} alt="" />
            </div>
            <div className="num">#{pokemon.id}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

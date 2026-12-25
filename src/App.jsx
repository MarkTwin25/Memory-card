import pokeball from "./assets/pokeball.png";
import "./App.css";
import Game from "./components/Game";
import GameEnd from "./components/GameEnd";
import WelcomePage from "./components/WelcomePage";
import { useState, useEffect } from "react";

function App() {
  const [region, setRegion] = useState("Kanto");
  const [level, setLevel] = useState("Easy");
  const [isGameStarted, setIsGameStarted] = useState(false);
  const [isPageRestartActive, setIsPageRestartActive] = useState(false);
  const [pokemons, setPokemons] = useState([]);
  const [score, setScore] = useState(0);
  const [record, setRecord] = useState(
    Number(localStorage.getItem("record")) || 0,
  );
  const [seenCards, setSeenCards] = useState(() => new Set([]));
  const [cardsCollected, setCardsCollected] = useState([]);
  const [isWinner, setIsWinner] = useState(false);
  const [loaderActive, setLoaderActive] = useState(false);

  const REGION_URLS = {
    Kanto: "https://pokeapi.co/api/v2/generation/1/",
    Johto: "https://pokeapi.co/api/v2/generation/2/",
    Hoenn: "https://pokeapi.co/api/v2/generation/3/",
  };
  const LEVEL_CARDS = {
    Easy: 3,
    Medium: 6,
    Hard: 9,
  };

  const url = REGION_URLS[region];
  const numCards = LEVEL_CARDS[level];

  function changeRegion(region) {
    setRegion(region);
  }

  function changeLevel(level) {
    setLevel(level);
  }

  function changeIsGameStarted() {
    setIsGameStarted(!isGameStarted);
  }

  function getRandomPokemons(pokemons, num) {
    const pokemonsToUse = [];
    const usedIndexs = new Set();
    while (usedIndexs.size < num) {
      const index = Math.floor(Math.random() * pokemons.length);
      if (!usedIndexs.has(index)) {
        usedIndexs.add(index);
        pokemonsToUse.push(pokemons[index]);
      }
    }
    return pokemonsToUse;
  }

  function shufflePokemons() {
    let arr = [...pokemons];
    for (let i = arr.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    const sameOrder = arr.every((p, i) => p === pokemons[i]);
    if (sameOrder) {
      shufflePokemons();
      return;
    }

    setPokemons(arr);
  }

  function pickCard(id, img) {
    if (seenCards.has(id)) {
      setIsPageRestartActive(true);
      return;
    }
    const nextScore = score + 1;
    setScore(nextScore);
    setSeenCards((prev) => {
      const copy = new Set(prev);
      copy.add(id);
      return copy;
    });
    setCardsCollected([
      ...cardsCollected,
      {
        id: id,
        img: img,
      },
    ]);

    if (nextScore > record) {
      let nextRecord = record + 1;
      setRecord(nextRecord);
    }

    if (nextScore === numCards) {
      setIsPageRestartActive(true);
      setIsWinner(true);
      return;
    }
    shufflePokemons();
  }

  function playAgain() {
    localStorage.setItem("record", record);
    setIsGameStarted(false);
    setIsPageRestartActive(false);
    setScore(0);
    setIsWinner(false);
    setPokemons([]);
    setSeenCards(() => new Set([]));
    setCardsCollected([]);
  }

  useEffect(() => {
    if (!isGameStarted) return;
    const controller = new AbortController();

    const fetchData = async () => {
      setLoaderActive(true);
      try {
        // Get region pokemons
        const query = await fetch(url, { signal: controller.signal });
        const data = await query.json();
        const pokemonsRegion = getRandomPokemons(
          data.pokemon_species,
          numCards,
        ).map((pokemon) => pokemon.url);

        // Get species page
        const speciesUrls = await Promise.all(
          pokemonsRegion.map(async (pokemonUrl) => {
            const res = await fetch(pokemonUrl, { signal: controller.signal });
            const species = await res.json();
            return species.varieties[0].pokemon.url;
          }),
        );
        // Get id and img from pokemon page
        const pokemonsObj = await Promise.all(
          speciesUrls.map(async (pokemonUrl) => {
            const res = await fetch(pokemonUrl, { signal: controller.signal });
            const pokemon = await res.json();
            return {
              id: pokemon.id,
              img: pokemon.sprites.other.dream_world.front_default,
            };
          }),
        );
        setPokemons(pokemonsObj);
        setLoaderActive(false);
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      }
    };
    fetchData();

    return () => controller.abort();
  }, [isGameStarted, url, numCards]);

  return (
    <div className="page-content">
      <div className="container">
        <header className={isGameStarted && !isPageRestartActive ? "game" : ""}>
          <h1>Memory Card Game</h1>
          {isGameStarted && !isPageRestartActive && (
            <div className="info">
              <div className="score">Score: {score}</div>
              <div className="record">Record: {record}</div>
            </div>
          )}
        </header>
      </div>
      {!isGameStarted && !isPageRestartActive && (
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
      {isGameStarted && !isPageRestartActive && (
        <Game pokemons={pokemons} pickCard={pickCard} />
      )}
      {isPageRestartActive && (
        <GameEnd
          isWinner={isWinner}
          numCards={numCards}
          record={record}
          score={score}
          cardsCollected={cardsCollected}
          playAgain={playAgain}
        />
      )}

      <div className={`loader ${!loaderActive ? "hidden" : ""}`}>
        <div className="loader-container">
          <img src={pokeball} alt="pokeball" />
        </div>
      </div>
    </div>
  );
}

export default App;

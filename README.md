# Memory Card Game

A simple memory card game built with React and Vite. The cards feature Pokémon from different regions, fetched from the [PokéAPI](https://pokeapi.co/).

## Demo

![Gameplay demo](docs/demo.gif)

[Watch the full demo video (MP4)](docs/demo.mp4)

## Try It!
[Memory Card Game](https://memory-card-rho-weld.vercel.app/)

## How to Play

1. Choose a region: **Kanto**, **Johto**, or **Hoenn**.
2. Choose a difficulty level:
   - **Easy:** 3 cards
   - **Medium:** 6 cards
   - **Hard:** 9 cards
3. Click a card to collect it — but be careful, the cards shuffle after every click!
4. Don't click the same Pokémon twice. If you do, the game ends.
5. Collect all cards to win.

Your high score is saved in the browser with `localStorage`.

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [PokéAPI](https://pokeapi.co/)

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run the linter:

```bash
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── WelcomePage.jsx   # Region and level selection
│   ├── Game.jsx          # Card grid
│   └── GameEnd.jsx       # Win/lose screen
├── styles/               # Component styles
├── assets/               # Images
├── App.jsx               # Main game logic
└── main.jsx              # App entry point
```

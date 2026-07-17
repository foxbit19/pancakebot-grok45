# PancakeBot generated with Grok 4.5

> **Sample app from my blog post comparing Composer 2.5 and Grok 4.5 — [read the write-up](https://dub.sh/wox8HiN).**

An AI agent that helps you design and build a custom pancake — pick a base, add toppings, and get suggestions along the way.


## Features

- Interactive pancake builder (base + toppings)
- Live preview of your pancake as you customize it
- AI agent chat panel with suggestions and quick-add actions
- Responsive, accessible UI

## Getting Started

```bash
# Install dependencies
npm install

# Run the dev server
npm start
```

The app will be available at `http://localhost:3000`.

## Project Structure

```
src/
  components/
    PancakeBuilder/   # Base & topping selection, live preview
    AgentChat/         # AI agent chat panel
  data/
    bases.js           # Pancake base options
    toppings.js         # Topping options
```

## Scripts

- `npm start` — run in development mode
- `npm run build` — create a production build
- `npm test` — run tests

## License

MIT
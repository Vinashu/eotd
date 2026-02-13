# EOTD Game

![Node.js](https://img.shields.io/badge/Node.js-runtime-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.19.x-000000?logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=000)
![Canvas](https://img.shields.io/badge/HTML5-Canvas-E34F26?logo=html5&logoColor=white)
![Status](https://img.shields.io/badge/status-active-2ea44f)

A browser-based implementation of **Escape of the Dead (EOTD) v1.02**.

This project recreates the 5-phase rules flow in a playable web prototype:
- Spawn zombies based on car-fix progress
- Assign and roll 4 action dice across Lawn, Barricade, and Garage
- Resolve attacks, repairs, and rewards
- Win at 100% car fix or lose when barricade HP reaches 0

## Tech stack

- **Frontend:** HTML5, CSS3, vanilla JavaScript
- **Rendering:** HTML5 Canvas
- **Backend/server:** Node.js + Express (static file serving)
- **Assets:** Sprite atlases (PNG) loaded from `public/assets/images`

## Project structure

- `public/index.html` — main UI
- `public/css/styles.css` — styles
- `public/js/app.js` — game logic and canvas rendering
- `public/assets/` — generated visual/audio assets
- `server.js` — Express server
- `doc/game-rules.md` — game rules reference

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000 in a browser.

## Rules reference

See [doc/game-rules.md](doc/game-rules.md) for the English rules used by this implementation.

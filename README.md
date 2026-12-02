# ASTRAVOID 2.0

ASTRAVOID is a TypeScript + React multiverse hub with a Java 21 / Spring Boot API foundation.

## Frontend architecture

- **TypeScript + React + Vite** — all six site sections are native TSX components; no iframe-based page rendering.
- **CSS** — shared responsive design system, animated atmosphere, and theme accent variables.
- **Local browser storage** — theme choice, graphics settings, XP, quests, and Shadow Hunt records.
- **Original artwork** — the four supplied SVG portal illustrations are in `frontend/public/art/`.
- **Original HTML archive** — the original source pages remain under `frontend/public/original-html/` as a reference; the React app does not load them.

## Rebuilt pages

- Main homepage — world selector, character portal, quick controls, social identity cards, quest panel, XP/rank display, achievements, and share control.
- Anime Worlds — all 19 original worlds with descriptions and theme selection.
- Shadow Hunt — 30-second reaction game, local top-ten records, and XP rewards.
- Settings — graphics presets, embers, mist, scanlines, and reduced-motion controls.
- How to Use — guide to the hub's main features.
- Minecraft — vanilla survival, building, exploration, redstone, and progression roadmap.

The previous `music.js` behavior has been rewritten as the React hook `frontend/src/useAmbientMusic.ts`, including volume preference and playback-position persistence. The original repository does not currently contain `dragonslayer-dark-ambient.mp3`; add that file to `frontend/public/assets/` to enable the soundtrack.

## Run the frontend

Requires Node.js 20 or newer.

```bash
cd frontend
npm install
npm run dev
```

The Vite development server normally runs at `http://localhost:5173`.

To verify the production build:

```bash
npm run build
```

## Run the backend

Requires Java 21 and Maven.

```bash
cd backend
mvn spring-boot:run
```

The API runs on port 8080 by default. Check `http://localhost:8080/api/health`.

## Backend configuration

PostgreSQL connection settings are supplied through environment variables:

- `SUPABASE_DB_URL` — the Supabase Session Pooler JDBC URL. Keep the username and password inside this secret URL; never commit it.

Set `CORS_ALLOWED_ORIGINS` to a comma-separated list of frontend origins when deploying. The local default is `http://localhost:5173`.

Never commit credentials or secrets.

## Render deployment

- Frontend: Render Static Site, root directory `frontend`, build command `npm install && npm run build`, publish directory `dist`.
- Backend: Render Web Service, Docker runtime, Dockerfile path `./backend/Dockerfile`, Docker context `.`. The container uses Java 21 and listens on Render's supplied `PORT`.
- Configure `SUPABASE_DB_URL` and `CORS_ALLOWED_ORIGINS` in the backend Render service after the Supabase connection is completed. Until then, the API service runs with database auto-configuration disabled so its health endpoint can be deployed independently.
- Configure a rewrite from all frontend paths to `/index.html` so direct visits to `/anime-worlds`, `/shadow-hunt`, `/settings`, `/how-to`, and `/minecraft` load the React application.

## Important current limitations

- XP, quests, and Shadow Hunt scores are currently local to the browser. They are not a secure global leaderboard.
- Account registration, authentication, PostgreSQL-backed player profiles, and server-validated rankings remain future backend work.
- The soundtrack control is ready, but the MP3 itself is not present in the source repository yet.

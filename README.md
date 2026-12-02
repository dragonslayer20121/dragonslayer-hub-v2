# DRAGONSLAYER // HUB 2.0

A personal, multi-theme hub built with React + Vite, with a Spring Boot API planned for accounts and a global leaderboard.

## Project structure

- `frontend/` — React + Vite application
- `backend/` — Java + Spring Boot REST API

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

## Current frontend features

- Four switchable visual realms: Shadow Monarch, Kurama, Anti-Magic, and Soul Reaper
- Responsive layout for desktop and mobile
- Personal social links
- Shadow Hunt reaction mini-game
- Local XP and best-round progress saved in the browser

## Backend

The Spring Boot service exposes `GET /api/health`. PostgreSQL connection settings are supplied through environment variables; no database credentials belong in source control.

## Roadmap

- PostgreSQL-backed player profiles
- Secure player accounts
- Server-validated XP and global leaderboard
- Render deployment for frontend, backend, and database

Local browser XP is a prototype only. It is not trusted for a global leaderboard.

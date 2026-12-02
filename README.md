# DRAGONSLAYER // HUB 2.0

A personal, multi-theme hub built with React + Vite and a Java Spring Boot REST API.

## Project structure

- `frontend/` — React + Vite application
- `backend/` — Java 21 + Spring Boot REST API

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` by default.

## Run the backend

Requires Java 21 and Maven.

```bash
cd backend
mvn spring-boot:run
```

The API runs on port 8080 by default. Check `http://localhost:8080/api/health`.

## Current frontend features

- Four switchable visual realms: Shadow Monarch, Kurama, Anti-Magic, and Soul Reaper
- Responsive layout for desktop and mobile
- Personal social links
- Shadow Hunt reaction mini-game
- Local XP and best-round progress saved in the browser

## Backend configuration

The API exposes `GET /api/health`. PostgreSQL connection settings are supplied through environment variables:

- `SPRING_DATASOURCE_URL`
- `SPRING_DATASOURCE_USERNAME`
- `SPRING_DATASOURCE_PASSWORD`

Set `CORS_ALLOWED_ORIGINS` to a comma-separated list of frontend origins when deploying. The local default is `http://localhost:5173`.

No database credentials or other secrets belong in source control.

## Deployment notes

- Deploy the frontend as a Render Static Site with root directory `frontend`, build command `npm install && npm run build`, and publish directory `dist`.
- Deploy the backend as a Render Web Service with runtime `docker`, Dockerfile path `./backend/Dockerfile`, and Docker context `.`. The container uses Java 21 and listens on Render's supplied `PORT`.
- Configure the backend's PostgreSQL and CORS environment variables in Render.

Local browser XP is a prototype only. It is not trusted for a global leaderboard.

## Roadmap

- PostgreSQL-backed player profiles
- Secure player accounts
- Server-validated XP and global leaderboard
- Render deployment for frontend, backend, and database

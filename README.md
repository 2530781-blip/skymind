# SkyMind — v0.5 scaffold (React + TypeScript)

This repository scaffold contains a modern frontend (Vite + React + TypeScript) and a minimal Node + Express backend. It is intended as a starting point for SkyMind v0.5.

Structure

- frontend/ — Vite React + TypeScript app with a simple Leaflet-based MapView, Dashboard page, and Sidebar.
- backend/ — Node + Express skeleton exposing a /api/missions endpoint (in-memory for now).
- ai/ — small Python stubs for future AI components.

Next steps

- Run `npm install` inside frontend and backend and start each with the scripts provided.
- I'll follow up with CI, Docker, and additional features (mission save, websocket telemetry, auth) on request.

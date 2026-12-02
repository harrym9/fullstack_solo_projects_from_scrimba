# From the Other Side — Sighting Page

A full-stack paranormal sightings web application built with **Node.js** (native `http`, `fs/promises`, and `events` — no Express), **Server-Sent Events (SSE)** for live news updates, and vanilla HTML/CSS/JavaScript.

## Features

- **Browse Sightings** (`public/sightings.html`): Fetches stored encounters from `/api` and renders expandable sighting cards.
- **Report a Sighting** (`public/upload-sighting.html`): Submits new encounters via `POST /api`, sanitizes HTML input with `sanitize-html`, persists to `data/data.json`, and emits a `sighting-added` event.
- **Live News Feed** (`public/news.html`): Streams real-time paranormal stories from `/api/news` using Server-Sent Events (`EventSource`).
- **Static File Server & 404 Handling**: Serves files from `public/` with content-type detection and a custom `404.html` fallback.

## Tech Stack

- **Backend:** Node.js (`node:http`, `node:fs/promises`, `node:path`, `node:events`), Server-Sent Events (SSE)
- **Security:** `sanitize-html`
- **Frontend:** HTML, CSS, Vanilla JavaScript (`fetch`, `EventSource`)
- **Storage:** Local JSON file (`data/data.json`)

## Project Structure

```text
11-sighting-page/
├── data/
│   ├── data.json          # Stored sightings
│   └── stories.js         # Stories for the live news SSE feed
├── events/
│   └── sightingEvents.js  # EventEmitter for sighting alerts
├── handlers/
│   └── routeHandlers.js   # GET /api, POST /api, and SSE /api/news handlers
├── public/
│   ├── index.html         # Home page
│   ├── sightings.html     # Sightings list page
│   ├── upload-sighting.html
│   ├── news.html          # Live news page
│   └── 404.html
├── utils/                 # Static serving, JSON parsing, sanitization, and file helpers
├── server.js              # HTTP server entry point
└── package.json
```

## Getting Started

1. **Install dependencies**
   ```bash
   cd 11-sighting-page
   npm install
   ```

2. **Start the server**
   ```bash
   npm start
   ```
   *(Or `node --watch server.js` during development.)*

3. **Open in your browser**
   Visit `http://localhost:8000`.

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api` | Returns all saved sightings as JSON |
| `POST` | `/api` | Sanitizes and saves a new sighting (`location`, `timeStamp`, `text`, `title`) |
| `GET` | `/api/news` | Server-Sent Events stream emitting random stories every 3 seconds |

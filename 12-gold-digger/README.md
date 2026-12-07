# GoldDigger

A full-stack app for tracking live gold prices and investing in gold, built with **pure Node.js** (no external frameworks or dependencies) and vanilla HTML/CSS/JavaScript.

## Features

- **Live Gold Price Stream (SSE):** Streams simulated gold prices every 3 seconds via Server-Sent Events (`/api/price`) with automatic connection status updates (`Live Price 🟢` / `Disconnected 🔴`).
- **Gold Investment Simulation:** Calculates purchased troy ounces (`ozt`) from the invested GBP amount and current live price via `POST /api/invest`.
- **Purchase Summary Modal:** Displays the transaction summary in a native HTML `<dialog>` modal.
- **Event-Driven Persistence:** Uses Node's `EventEmitter` (`investment-made`) to asynchronously log each purchase to `data/data_log.json`.
- **Static File Server & 404 Page:** Serves `public/` assets with MIME type detection and a custom `404.html` fallback.

## Tech Stack

- **Backend:** Node.js (`node:http`, `node:fs/promises`, `node:path`, `node:events`), Server-Sent Events (SSE)
- **Frontend:** HTML (`<dialog>`), CSS, Vanilla JavaScript (`EventSource`, `fetch`)
- **Storage:** Local JSON file (`data/data_log.json`)

## Project Structure

```text
12-gold-digger/
├── data/
│   └── data_log.json           # Logged gold investments
├── events/
│   └── investmentEvents.js     # EventEmitter wiring investment-made -> logData
├── handlers/
│   └── routeHandlers.js        # SSE price stream & POST /api/invest handlers
├── public/
│   ├── index.html
│   ├── index.css
│   ├── index.js
│   ├── 404.html
│   └── gold.png
├── utils/
│   ├── getGoldPrice.js
│   ├── getMimeType.js
│   ├── logData.js
│   ├── sendResponse.js
│   └── serveStatic.js
├── package.json
└── server.js
```

## Getting Started

1. **Navigate to the project directory**
   ```bash
   cd 12-gold-digger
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
| `GET` | `/api/price` | Server-Sent Events stream emitting `{ event, price }` every 3 seconds |
| `POST` | `/api/invest` | Accepts `{ amount, price }`, logs the purchase, and returns purchased ounces |

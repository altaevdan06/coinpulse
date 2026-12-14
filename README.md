# CoinPulse — Cryptocurrency Market Tracker & Watchlist

Single-page React application developed for the **SFT6311 Front-end Development** final project. CoinPulse solves the problem of monitoring real-time cryptocurrency prices, filtering market gainers and losers, managing a persistent watchlist, and configuring target price alerts.

## Team & Responsibilities

- **Daniyar Altayev**: Project architecture, client-side routing (`React Router`), CoinGecko REST API integration, Markets catalogue (`/markets`), Coin Details (`/markets/:id`), custom hooks (`useFetch`, `useLocalStorage`), performance optimizations (`useMemo`, `useCallback`, `React.memo`, debouncing), unit & hook tests.
- **[Partner Name]**: Global state via Context API (Light/Dark theme, USD/KZT currency switcher, shared Watchlist), Watchlist page (`/watchlist`), controlled Price Alert form with validation (`/alert`), Compound Components pattern (`FilterPanel`), responsive layout (360/768/1280 px), WCAG accessibility, component & interaction tests.

## Routes

- `/` — Home (market overview, 24h top gainer/loser highlights, top market cap coins)
- `/markets` — Cryptocurrency Markets (debounced search, category filters, sorting, add/remove watchlist)
- `/markets/:id` — Coin Details (24h high/low, market cap, 24h volume, description, quick alert link)
- `/watchlist` — Saved Watchlist (persisted in `localStorage`)
- `/alert` — Price Alert Creation & Active Alerts Manager
- `*` — 404 Not Found Page

## External Libraries & APIs

- **React 18** & **React Router DOM v6** — UI rendering and client-side routing
- **Vitest** & **React Testing Library** — Automated unit, component, and user-interaction testing
- **CoinGecko Public API** (`https://api.coingecko.com/api/v3`) — Real-time cryptocurrency market data (no API keys required)

## Setup & Run Instructions

```bash
npm install
npm start
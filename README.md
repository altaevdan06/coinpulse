# CoinPulse — Cryptocurrency Market Tracker & Personal Watchlist

**CoinPulse** is a responsive, accessible single-page React application developed by **Daniyar Altayev** for the **SFT6311 Front-end Development** final project. It solves the problem of tracking real-time cryptocurrency market prices, filtering top-performing assets, managing a persistent personal watchlist, and configuring custom target price alerts in both USD and KZT.

## Live Demo & Repository

- **Live Demo (Vercel):** `https://coinpulse-henna.vercel.app`
- **GitHub Repository:** https://github.com/altaevdan06/coinpulse

## Screenshots

### Home & Market Overview (Light Theme)
![Home Overview](docs/screenshots/home.png)

### Markets Catalogue & Filters (Dark Theme)
![Markets Catalogue](docs/screenshots/markets.png)

### Price Alert Form & Validation
![Price Alert Form](docs/screenshots/pricealert.png)

### Lighthouse Accessibility Audit & Automated Tests
![Lighthouse Accessibility](docs/screenshots/lighthouse.png)
![Automated Tests](docs/screenshots/test.png)

## Author & Implemented Requirements (F1–F12)

- **Author:** Daniyar Altayev
- **Covered Requirements:**
  - **F1 (Component-based UI):** Reusable functional components organized into `layout/`, `common/`, and `crypto/`.
  - **F2 (Interactivity with `useState`):** Real-time search, category filtering (`All`, `24h Gainers`, `24h Losers`, `Top 10`), multi-criteria sorting, and Watchlist toggles.
  - **F3 (Side effects with `useEffect`):** REST API data fetching on mount with `AbortController` cleanup and debounced search timer cleanup (`clearTimeout`).
  - **F4 (Global state with Context API):** `AppContext` managing Light/Dark theme, USD/KZT display currency, persistent Watchlist, and active Price Alerts across all routes.
  - **F5 (Client-side routing with React Router v6):** 6 routes (`/`, `/markets`, `/markets/:id`, `/watchlist`, `/alert`, and `*` 404 page) with semantic navigation.
  - **F6 (Controlled form with validation):** `PriceAlertForm` with inline error messages, disabled submit button while invalid, and success confirmation state.
  - **F7 (REST API integration):** Live cryptocurrency data from CoinGecko Public API with explicit Loading, Error (with Retry), and Empty states.
  - **F8 (Custom hooks):** `useLocalStorage` (used across theme, currency, watchlist, and alerts) and `useFetch` (used across `HomePage`, `MarketsPage`, `CoinDetailsPage`, and `WatchlistPage`).
  - **F9 (Performance optimizations):** `useMemo` for filtering/sorting, `React.memo` + `useCallback` for `CoinCard` rendering, input debouncing (350 ms), and `React.lazy` + `Suspense` route code splitting.
  - **F10 (Advanced pattern):** Compound Components pattern implemented in `FilterPanel` (`FilterPanel.Search`, `FilterPanel.Category`, `FilterPanel.Sort`, `FilterPanel.Reset`).
  - **F11 (Responsive layout):** Tested across 360 px, 768 px, and 1280 px viewports without horizontal overflow.
  - **F12 (Accessibility):** Semantic HTML landmarks, skip-to-content link, visible keyboard focus (`:focus-visible`), descriptive `alt` and `aria-label` attributes, and WCAG AA contrast (>= 4.5:1).

## Application Routes

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `HomePage` | Market highlights (tracked assets count, 24h top gainer/loser, watchlist count) and top market cap leaders. |
| `/markets` | `MarketsPage` | Full cryptocurrency list with debounced search, category filters, sorting, and Watchlist toggles. |
| `/markets/:id` | `CoinDetailsPage` | Detailed metrics for a single coin (24h High/Low, Market Cap, 24h Volume, Rank, description) and quick alert setup. |
| `/watchlist` | `WatchlistPage` | Persistent list of user-saved cryptocurrencies stored in `localStorage`. |
| `/alert` | `AlertPage` | Controlled form with validation to create target price alerts and manage active alerts. |
| `*` | `NotFoundPage` | Custom 404 Not Found page with return navigation. |

## External Libraries & Public API

- **React 18 (`react`, `react-dom`)** — Functional component UI and hooks.
- **React Router DOM v6 (`react-router-dom`)** — Client-side routing and URL parameter handling.
- **Vite (`vite`, `@vitejs/plugin-react`)** — Development server and production bundler.
- **Vitest & React Testing Library (`vitest`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`)** — Automated unit, component, and user-interaction testing.
- **CoinGecko Public REST API (`https://api.coingecko.com/api/v3`)** — Free public cryptocurrency market data endpoint (no API keys required).

## Setup & Run Instructions

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/altaevdan06/coinpulse.git](https://github.com/altaevdan06/coinpulse.git)
   cd coinpulse
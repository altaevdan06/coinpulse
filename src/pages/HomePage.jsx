import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { MARKETS_ENDPOINT } from '../api/coingecko'
import { useFetch } from '../hooks/useFetch'
import { useAppContext } from '../hooks/useAppContext'
import StatusBanner from '../components/common/StatusBanner'
import CoinList from '../components/crypto/CoinList'
import { formatPercentage } from '../utils/formatters'

export default function HomePage() {
  const { data: coins, loading, error, refetch } = useFetch(MARKETS_ENDPOINT)
  const { watchlist, alerts } = useAppContext()

  const { topCoins, topGainer, topLoser } = useMemo(() => {
    if (!Array.isArray(coins) || coins.length === 0) {
      return { topCoins: [], topGainer: null, topLoser: null }
    }
    const sortedByChange = [...coins].sort(
      (a, b) => (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0)
    )
    return {
      topCoins: coins.slice(0, 4),
      topGainer: sortedByChange[0],
      topLoser: sortedByChange[sortedByChange.length - 1]
    }
  }, [coins])

  return (
    <div className="page-stack">
      <section className="hero-banner">
        <span className="hero-pill">LIVE CRYPTO ANALYTICS</span>
        <h1>
          Track Crypto Markets with <span>Precision</span>
        </h1>
        <p>
          Monitor real-time prices, filter top-performing assets, build your personal watchlist,
          and set custom target price alerts.
        </p>
        <div className="hero-actions">
          <Link to="/markets" className="btn-primary">
            Explore All Markets
          </Link>
          <Link to="/alert" className="btn-secondary">
            Create Price Alert
          </Link>
        </div>
      </section>

      <section className="stats-grid" aria-label="Market Highlights">
        <div className="stat-card">
          <span className="stat-label">Tracked Assets</span>
          <strong className="stat-value">{coins ? coins.length : '—'}</strong>
          <span className="stat-sub">Live via CoinGecko API</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Top 24h Gainer</span>
          <strong className="stat-value">
            {topGainer ? `${topGainer.name} (${formatPercentage(topGainer.price_change_percentage_24h)})` : '—'}
          </strong>
          <span className="stat-sub">Highest 24h momentum</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Your Watchlist &amp; Alerts</span>
          <strong className="stat-value">
            {watchlist.length} Saved / {alerts.length} Alerts
          </strong>
          <span className="stat-sub">Synced with LocalStorage</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Biggest 24h Drop</span>
          <strong className="stat-value">
            {topLoser ? `${topLoser.name} (${formatPercentage(topLoser.price_change_percentage_24h)})` : '—'}
          </strong>
          <span className="stat-sub">24h market pullback</span>
        </div>
      </section>

      <section>
        <div className="section-head-row">
          <div>
            <h2>Top Market Cap Leaders</h2>
            <p className="muted-text">Leading cryptocurrencies by total market valuation</p>
          </div>
          <Link to="/markets" className="btn-outline">
            View Full List →
          </Link>
        </div>

        {loading && <StatusBanner type="loading" />}
        {!loading && error && <StatusBanner type="error" message={error} onRetry={refetch} />}
        {!loading && !error && topCoins.length > 0 && <CoinList coins={topCoins} />}
      </section>
    </div>
  )
}
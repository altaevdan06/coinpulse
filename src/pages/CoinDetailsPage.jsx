import { useParams, Link } from 'react-router-dom'
import { getCoinDetailEndpoint } from '../api/coingecko'
import { useFetch } from '../hooks/useFetch'
import { useAppContext } from '../hooks/useAppContext'
import StatusBanner from '../components/common/StatusBanner'
import { formatCurrency, formatCompactNumber, formatPercentage } from '../utils/formatters'

export default function CoinDetailsPage() {
  const { id } = useParams()
  const { data: coin, loading, error, refetch } = useFetch(getCoinDetailEndpoint(id))
  const { currency, isInWatchlist, toggleWatchlist } = useAppContext()

  if (loading) return <StatusBanner type="loading" message="Loading coin details..." />
  if (error) return <StatusBanner type="error" message={error} onRetry={refetch} />
  if (!coin) return <StatusBanner type="empty" message="Cryptocurrency details not found." />

  const market = coin.market_data || {}
  const currentPrice = market.current_price?.usd
  const high24h = market.high_24h?.usd
  const low24h = market.low_24h?.usd
  const marketCap = market.market_cap?.usd
  const volume24h = market.total_volume?.usd
  const change24h = market.price_change_percentage_24h ?? 0
  const saved = isInWatchlist(coin.id)

  const cleanDescription = coin.description?.en
    ? coin.description.en.replace(/<[^>]+>/g, '').split('. ').slice(0, 3).join('. ') + '.'
    : 'No description available for this digital asset.'

  return (
    <section className="page-stack">
      <div className="breadcrumb-bar">
        <Link to="/markets" className="btn-outline">
          ← Back to Markets
        </Link>
      </div>

      <div className="detail-card">
        <div className="detail-header">
          <div className="coin-identity">
            {coin.image?.large && (
              <img
                src={coin.image.large}
                alt={`${coin.name} logo`}
                width="56"
                height="56"
                className="coin-logo-lg"
              />
            )}
            <div>
              <span className="rank-pill">Rank #{coin.market_cap_rank || 'N/A'}</span>
              <h1>
                {coin.name} <span>({coin.symbol?.toUpperCase()})</span>
              </h1>
            </div>
          </div>

          <div className="detail-actions">
            <button
              type="button"
              className={saved ? 'fav-btn saved' : 'fav-btn'}
              onClick={() => toggleWatchlist(coin.id)}
              aria-pressed={saved}
            >
              {saved ? '★ In Watchlist' : '☆ Add to Watchlist'}
            </button>
            <Link to={`/alert?coin=${coin.id}`} className="btn-primary">
              Set Price Alert
            </Link>
          </div>
        </div>

        <div className="detail-price-box">
          <span className="detail-price">{formatCurrency(currentPrice, currency)}</span>
          <span className={change24h >= 0 ? 'change-badge positive' : 'change-badge negative'}>
            {formatPercentage(change24h)} (24h)
          </span>
        </div>

        <div className="detail-metrics-grid">
          <div className="metric-tile">
            <span>24h High</span>
            <strong>{formatCurrency(high24h, currency)}</strong>
          </div>
          <div className="metric-tile">
            <span>24h Low</span>
            <strong>{formatCurrency(low24h, currency)}</strong>
          </div>
          <div className="metric-tile">
            <span>Market Cap</span>
            <strong>{formatCompactNumber(marketCap, currency)}</strong>
          </div>
          <div className="metric-tile">
            <span>24h Volume</span>
            <strong>{formatCompactNumber(volume24h, currency)}</strong>
          </div>
        </div>

        <div className="detail-about">
          <h2>About {coin.name}</h2>
          <p>{cleanDescription}</p>
        </div>
      </div>
    </section>
  )
}
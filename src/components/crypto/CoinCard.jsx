import React from 'react'
import { Link } from 'react-router-dom'
import { formatCurrency, formatCompactNumber, formatPercentage } from '../../utils/formatters'

const CoinCard = React.memo(function CoinCard({
  coin,
  currency,
  isSaved,
  onToggleWatchlist
}) {
  const change24h = coin.price_change_percentage_24h ?? 0
  const isPositive = change24h >= 0

  return (
    <article className="coin-card">
      <div className="coin-card-top">
        <div className="coin-identity">
          <img
            src={coin.image}
            alt={`${coin.name} (${coin.symbol.toUpperCase()}) logo`}
            className="coin-logo"
            width="36"
            height="36"
            loading="lazy"
          />
          <div>
            <h3 className="coin-name">{coin.name}</h3>
            <span className="coin-symbol">{coin.symbol.toUpperCase()}</span>
          </div>
        </div>

        <button
          type="button"
          className={isSaved ? 'fav-btn saved' : 'fav-btn'}
          onClick={() => onToggleWatchlist(coin.id)}
          aria-pressed={isSaved}
          aria-label={
            isSaved
              ? `Remove ${coin.name} from watchlist`
              : `Add ${coin.name} to watchlist`
          }
        >
          {isSaved ? '★ Saved' : '☆ Watch'}
        </button>
      </div>

      <div className="coin-metrics">
        <div className="coin-price-row">
          <span className="coin-price">{formatCurrency(coin.current_price, currency)}</span>
          <span className={isPositive ? 'change-badge positive' : 'change-badge negative'}>
            {formatPercentage(change24h)}
          </span>
        </div>

        <dl className="coin-meta-list">
          <div>
            <dt>Rank</dt>
            <dd>#{coin.market_cap_rank || '—'}</dd>
          </div>
          <div>
            <dt>Market Cap</dt>
            <dd>{formatCompactNumber(coin.market_cap, currency)}</dd>
          </div>
        </dl>
      </div>

      <div className="coin-card-footer">
        <Link to={`/markets/${coin.id}`} className="btn-secondary full-width">
          View Details
        </Link>
      </div>
    </article>
  )
})

export default CoinCard
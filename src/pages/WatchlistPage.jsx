import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { MARKETS_ENDPOINT } from '../api/coingecko'
import { useFetch } from '../hooks/useFetch'
import { useAppContext } from '../hooks/useAppContext'
import StatusBanner from '../components/common/StatusBanner'
import CoinList from '../components/crypto/CoinList'

export default function WatchlistPage() {
  const { data: coins, loading, error, refetch } = useFetch(MARKETS_ENDPOINT)
  const { watchlist } = useAppContext()

  const savedCoins = useMemo(() => {
    if (!Array.isArray(coins)) return []
    return coins.filter((coin) => watchlist.includes(coin.id))
  }, [coins, watchlist])

  return (
    <section className="page-stack">
      <div className="section-head-row">
        <div>
          <h1>Your Watchlist</h1>
          <p className="muted-text">
            Saved cryptocurrencies stored persistently in your browser ({watchlist.length})
          </p>
        </div>
        <Link to="/markets" className="btn-primary">
          + Add More Coins
        </Link>
      </div>

      {loading && <StatusBanner type="loading" />}
      {!loading && error && <StatusBanner type="error" message={error} onRetry={refetch} />}
      {!loading && !error && savedCoins.length === 0 && (
        <StatusBanner
          type="empty"
          message="Your watchlist is currently empty. Browse Markets and click 'Watch' on any coin."
        />
      )}
      {!loading && !error && savedCoins.length > 0 && <CoinList coins={savedCoins} />}
    </section>
  )
}
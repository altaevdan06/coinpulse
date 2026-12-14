import CoinCard from './CoinCard'
import { useAppContext } from '../../hooks/useAppContext'

export default function CoinList({ coins }) {
  const { currency, isInWatchlist, toggleWatchlist } = useAppContext()

  return (
    <div className="coins-grid">
      {coins.map((coin) => (
        <CoinCard
          key={coin.id}
          coin={coin}
          currency={currency}
          isSaved={isInWatchlist(coin.id)}
          onToggleWatchlist={toggleWatchlist}
        />
      ))}
    </div>
  )
}
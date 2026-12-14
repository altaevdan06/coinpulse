import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CoinCard from '../components/crypto/CoinCard'

const mockCoin = {
  id: 'bitcoin',
  name: 'Bitcoin',
  symbol: 'btc',
  image: 'https://example.com/btc.png',
  current_price: 95000,
  price_change_percentage_24h: 3.45,
  market_cap_rank: 1,
  market_cap: 1800000000000
}

describe('CoinCard component', () => {
  it('renders coin name, ticker, formatted price, and watchlist status', () => {
    render(
      <MemoryRouter>
        <CoinCard
          coin={mockCoin}
          currency="USD"
          isSaved={false}
          onToggleWatchlist={vi.fn()}
        />
      </MemoryRouter>
    )

    expect(screen.getByText('Bitcoin')).toBeInTheDocument()
    expect(screen.getByText('BTC')).toBeInTheDocument()
    expect(screen.getByText('$95,000.00')).toBeInTheDocument()
    expect(screen.getByText('+3.45%')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /add bitcoin to watchlist/i })).toBeInTheDocument()
  })
})
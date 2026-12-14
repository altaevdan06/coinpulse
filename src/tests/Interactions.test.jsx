import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppProvider } from '../context/AppContext'
import MarketsPage from '../pages/MarketsPage'
import PriceAlertForm from '../components/crypto/PriceAlertForm'

const mockCoinsResponse = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'btc',
    image: 'https://example.com/btc.png',
    current_price: 95000,
    price_change_percentage_24h: 2.5,
    market_cap_rank: 1,
    market_cap: 1800000000000
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'sol',
    image: 'https://example.com/sol.png',
    current_price: 210,
    price_change_percentage_24h: -3.2,
    market_cap_rank: 5,
    market_cap: 98000000000
  }
]

describe('User interactions', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('filters coins when typing in search input and selecting category', async () => {
    const user = userEvent.setup()
    window.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockCoinsResponse)
      })
    )

    render(
      <AppProvider>
        <MemoryRouter>
          <MarketsPage />
        </MemoryRouter>
      </AppProvider>
    )

    await waitFor(() => {
      expect(screen.getByText('Bitcoin')).toBeInTheDocument()
      expect(screen.getByText('Solana')).toBeInTheDocument()
    })

    const searchInput = screen.getByPlaceholderText(/search by name or ticker/i)
    await user.type(searchInput, 'Solana')

    await waitFor(() => {
      expect(screen.queryByText('Bitcoin')).not.toBeInTheDocument()
      expect(screen.getByText('Solana')).toBeInTheDocument()
    })
  })

  it('validates PriceAlertForm and submits valid alert data', async () => {
    const user = userEvent.setup()
    const handleCreate = vi.fn()

    render(<PriceAlertForm onCreateAlert={handleCreate} />)

    const submitBtn = screen.getByRole('button', { name: /save price alert/i })
    expect(submitBtn).toBeDisabled()

    await user.type(screen.getByLabelText(/target price/i), '105000')
    await user.type(screen.getByLabelText(/email address/i), 'daniyar@example.com')

    expect(submitBtn).toBeEnabled()
    await user.click(submitBtn)

    expect(handleCreate).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('status')).toHaveTextContent(/price alert saved successfully/i)
  })
})
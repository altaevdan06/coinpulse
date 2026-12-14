import { useState, useEffect, useMemo, useCallback } from 'react'
import { MARKETS_ENDPOINT } from '../api/coingecko'
import { useFetch } from '../hooks/useFetch'
import StatusBanner from '../components/common/StatusBanner'
import CoinList from '../components/crypto/CoinList'
import FilterPanel from '../components/crypto/FilterPanel'

const CATEGORY_OPTIONS = [
  { value: 'all', label: 'All Assets (Top 50)' },
  { value: 'gainers', label: '24h Gainers (> 0%)' },
  { value: 'losers', label: '24h Losers (< 0%)' },
  { value: 'top10', label: 'Top 10 by Market Cap' }
]

const SORT_OPTIONS = [
  { value: 'rank-asc', label: 'Market Cap Rank' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'change-desc', label: '24h Change: Highest' },
  { value: 'name-asc', label: 'Name: A–Z' }
]

export default function MarketsPage() {
  const { data: coins, loading, error, refetch } = useFetch(MARKETS_ENDPOINT)

  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sortBy, setSortBy] = useState('rank-asc')

  // F3 & F9: Debouncing поиска (350 мс) + очистка таймера
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput)
    }, 350)

    return () => {
      clearTimeout(timer)
    }
  }, [searchInput])

  const handleReset = useCallback(() => {
    setSearchInput('')
    setDebouncedSearch('')
    setCategory('all')
    setSortBy('rank-asc')
  }, [])

  // F9: Мемоизация фильтрации и сортировки
  const filteredCoins = useMemo(() => {
    if (!Array.isArray(coins)) return []

    const query = debouncedSearch.trim().toLowerCase()

    const filtered = coins.filter((coin) => {
      const matchesSearch =
        !query ||
        coin.name.toLowerCase().includes(query) ||
        coin.symbol.toLowerCase().includes(query)

      const change = coin.price_change_percentage_24h ?? 0
      let matchesCategory = true
      if (category === 'gainers') matchesCategory = change > 0
      if (category === 'losers') matchesCategory = change < 0
      if (category === 'top10') matchesCategory = (coin.market_cap_rank ?? 999) <= 10

      return matchesSearch && matchesCategory
    })

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-desc') return (b.current_price ?? 0) - (a.current_price ?? 0)
      if (sortBy === 'price-asc') return (a.current_price ?? 0) - (b.current_price ?? 0)
      if (sortBy === 'change-desc') {
        return (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0)
      }
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name)
      return (a.market_cap_rank ?? 999) - (b.market_cap_rank ?? 999)
    })
  }, [coins, debouncedSearch, category, sortBy])

  return (
    <section className="page-stack">
      <div className="section-head-row">
        <div>
          <h1>Cryptocurrency Markets</h1>
          <p className="muted-text">Filter, search and sort real-time cryptocurrency prices</p>
        </div>
      </div>

      {/* F10: Compound Components Pattern */}
      <FilterPanel
        search={searchInput}
        onSearchChange={setSearchInput}
        category={category}
        onCategoryChange={setCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onReset={handleReset}
      >
        <FilterPanel.Search />
        <div className="filter-controls-row">
          <FilterPanel.Category options={CATEGORY_OPTIONS} />
          <FilterPanel.Sort options={SORT_OPTIONS} />
          <FilterPanel.Reset />
        </div>
      </FilterPanel>

      {loading && <StatusBanner type="loading" />}
      {!loading && error && <StatusBanner type="error" message={error} onRetry={refetch} />}
      {!loading && !error && filteredCoins.length === 0 && (
        <StatusBanner type="empty" />
      )}
      {!loading && !error && filteredCoins.length > 0 && (
        <CoinList coins={filteredCoins} />
      )}
    </section>
  )
}
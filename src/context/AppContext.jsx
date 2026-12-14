import { useEffect, useCallback, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { AppContext } from './appContextObject'

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('coinpulse_theme', 'light')
  const [currency, setCurrency] = useLocalStorage('coinpulse_currency', 'USD')
  const [watchlist, setWatchlist] = useLocalStorage('coinpulse_watchlist', ['bitcoin', 'ethereum'])
  const [alerts, setAlerts] = useLocalStorage('coinpulse_alerts', [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [setTheme])

  const toggleCurrency = useCallback(() => {
    setCurrency((prev) => (prev === 'USD' ? 'KZT' : 'USD'))
  }, [setCurrency])

  const toggleWatchlist = useCallback(
    (coinId) => {
      setWatchlist((prev) =>
        prev.includes(coinId) ? prev.filter((id) => id !== coinId) : [...prev, coinId]
      )
    },
    [setWatchlist]
  )

  const isInWatchlist = useCallback(
    (coinId) => watchlist.includes(coinId),
    [watchlist]
  )

  const addAlert = useCallback(
    (newAlert) => {
      setAlerts((prev) => [
        {
          id: `ALT-${Date.now()}`,
          createdAt: new Date().toLocaleString(),
          ...newAlert
        },
        ...prev
      ])
    },
    [setAlerts]
  )

  const removeAlert = useCallback(
    (alertId) => {
      setAlerts((prev) => prev.filter((item) => item.id !== alertId))
    },
    [setAlerts]
  )

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      currency,
      toggleCurrency,
      watchlist,
      toggleWatchlist,
      isInWatchlist,
      alerts,
      addAlert,
      removeAlert
    }),
    [
      theme,
      toggleTheme,
      currency,
      toggleCurrency,
      watchlist,
      toggleWatchlist,
      isInWatchlist,
      alerts,
      addAlert,
      removeAlert
    ]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
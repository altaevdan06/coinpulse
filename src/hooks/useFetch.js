import { useState, useEffect, useCallback } from 'react'

export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(Boolean(url))
  const [error, setError] = useState(null)
  const [reloadTrigger, setReloadTrigger] = useState(0)

  const refetch = useCallback(() => {
    setReloadTrigger((prev) => prev + 1)
  }, [])

  useEffect(() => {
    if (!url) return

    const controller = new AbortController()
    const cacheKey = `coinpulse_cache_${url}`

    async function fetchData() {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`API Error: ${response.status} ${response.statusText}`)
        }
        const json = await response.json()
        setData(json)
        try {
          window.sessionStorage.setItem(cacheKey, JSON.stringify(json))
        } catch {
          // Ignore sessionStorage errors
        }
      } catch (err) {
        if (err.name === 'AbortError') return

        // Если CoinGecko вернул 429 Too Many Requests при частых обновлениях — пробуем взять кеш сессии
        const cached = window.sessionStorage.getItem(cacheKey)
        if (cached) {
          setData(JSON.parse(cached))
          setError(null)
        } else {
          setError(err.message || 'Failed to load data from CoinGecko API.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      controller.abort()
    }
  }, [url, reloadTrigger])

  return { data, loading, error, refetch }
}
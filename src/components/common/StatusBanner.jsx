export default function StatusBanner({ type = 'loading', message, onRetry }) {
  if (type === 'loading') {
    return (
      <div className="status-box" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <p>{message || 'Loading market data from CoinGecko API...'}</p>
      </div>
    )
  }

  if (type === 'error') {
    return (
      <div className="status-box status-error" role="alert">
        <h3>Unable to Load Data</h3>
        <p>{message || 'Something went wrong while fetching cryptocurrency data.'}</p>
        {onRetry && (
          <button type="button" className="btn-primary" onClick={onRetry}>
            Try Again
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="status-box status-empty" role="status">
      <h3>No Results Found</h3>
      <p>{message || 'No cryptocurrencies match your current search or filter criteria.'}</p>
    </div>
  )
}
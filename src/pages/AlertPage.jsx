import { useSearchParams } from 'react-router-dom'
import { useAppContext } from '../hooks/useAppContext'
import PriceAlertForm from '../components/crypto/PriceAlertForm'
import { formatCurrency } from '../utils/formatters'

export default function AlertPage() {
  const [searchParams] = useSearchParams()
  const preselectedCoin = searchParams.get('coin') || 'bitcoin'
  const { alerts, addAlert, removeAlert, currency } = useAppContext()

  return (
    <section className="page-stack">
      <div className="section-head-row">
        <div>
          <h1>Price Alerts</h1>
          <p className="muted-text">
            Configure custom target price triggers for your tracked assets
          </p>
        </div>
      </div>

      <div className="alerts-layout">
        <PriceAlertForm defaultCoinId={preselectedCoin} onCreateAlert={addAlert} />

        <div className="saved-alerts-panel">
          <h3>Active Alerts ({alerts.length})</h3>
          {alerts.length === 0 ? (
            <p className="muted-text">
              No price alerts configured yet. Use the form to create your first alert.
            </p>
          ) : (
            <ul className="alerts-list">
              {alerts.map((alert) => (
                <li key={alert.id} className="alert-item">
                  <div>
                    <strong>{alert.coinName}</strong>
                    <p>
                      Notify <b>{alert.email}</b> when price goes{' '}
                      <span className="highlight-text">{alert.condition}</span>{' '}
                      <b>{formatCurrency(alert.targetPrice, currency)}</b>
                    </p>
                    {alert.note && <p className="alert-note">Note: {alert.note}</p>}
                    <span className="alert-time">Created: {alert.createdAt}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-danger-sm"
                    onClick={() => removeAlert(alert.id)}
                    aria-label={`Delete alert for ${alert.coinName}`}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
import { useState } from 'react'

const COIN_OPTIONS = [
  { id: 'bitcoin', name: 'Bitcoin (BTC)' },
  { id: 'ethereum', name: 'Ethereum (ETH)' },
  { id: 'solana', name: 'Solana (SOL)' },
  { id: 'ripple', name: 'XRP (XRP)' },
  { id: 'cardano', name: 'Cardano (ADA)' },
  { id: 'toncoin', name: 'Toncoin (TON)' }
]

export default function PriceAlertForm({ defaultCoinId = 'bitcoin', onCreateAlert }) {
  const [formData, setFormData] = useState({
    coinId: defaultCoinId,
    condition: 'above',
    targetPrice: '',
    email: '',
    note: ''
  })

  const [touched, setTouched] = useState({})
  const [submittedSuccess, setSubmittedSuccess] = useState(false)

  const validate = (values) => {
    const errors = {}
    const priceNum = Number(values.targetPrice)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!values.coinId) {
      errors.coinId = 'Please select a cryptocurrency.'
    }

    if (!values.targetPrice.trim()) {
      errors.targetPrice = 'Target price in USD is required.'
    } else if (Number.isNaN(priceNum) || priceNum <= 0) {
      errors.targetPrice = 'Target price must be a positive number.'
    }

    if (!values.email.trim()) {
      errors.email = 'Notification email is required.'
    } else if (!emailRegex.test(values.email)) {
      errors.email = 'Please enter a valid email address.'
    }

    if (values.note.length > 120) {
      errors.note = 'Note cannot exceed 120 characters.'
    }

    return errors
  }

  const errors = validate(formData)
  const isFormValid = Object.keys(errors).length === 0

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setSubmittedSuccess(false)
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setTouched({
      coinId: true,
      targetPrice: true,
      email: true,
      note: true
    })

    if (!isFormValid) return

    const selectedCoin = COIN_OPTIONS.find((c) => c.id === formData.coinId)
    onCreateAlert({
      coinId: formData.coinId,
      coinName: selectedCoin ? selectedCoin.name : formData.coinId,
      condition: formData.condition,
      targetPrice: Number(formData.targetPrice),
      email: formData.email.trim(),
      note: formData.note.trim()
    })

    setSubmittedSuccess(true)
    setFormData((prev) => ({
      ...prev,
      targetPrice: '',
      note: ''
    }))
    setTouched({})
  }

  return (
    <form className="alert-form-card" onSubmit={handleSubmit} noValidate>
      <h3>Create Price Alert</h3>

      {submittedSuccess && (
        <div className="alert-banner success" role="status">
          Price alert saved successfully! You will be notified when the target price is reached.
        </div>
      )}

      <div className="form-field">
        <label htmlFor="alert-coin">Cryptocurrency *</label>
        <select
          id="alert-coin"
          name="coinId"
          value={formData.coinId}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          {COIN_OPTIONS.map((coin) => (
            <option key={coin.id} value={coin.id}>
              {coin.name}
            </option>
          ))}
        </select>
        {touched.coinId && errors.coinId && (
          <span className="field-error" role="alert">
            {errors.coinId}
          </span>
        )}
      </div>

      <div className="form-row-two">
        <div className="form-field">
          <label htmlFor="alert-condition">Condition *</label>
          <select
            id="alert-condition"
            name="condition"
            value={formData.condition}
            onChange={handleChange}
          >
            <option value="above">Price rises above</option>
            <option value="below">Price drops below</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="alert-price">Target Price (USD) *</label>
          <input
            id="alert-price"
            name="targetPrice"
            type="number"
            step="any"
            min="0.0001"
            placeholder="e.g. 105000"
            value={formData.targetPrice}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.targetPrice && errors.targetPrice)}
          />
          {touched.targetPrice && errors.targetPrice && (
            <span className="field-error" role="alert">
              {errors.targetPrice}
            </span>
          )}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="alert-email">Email Address *</label>
        <input
          id="alert-email"
          name="email"
          type="email"
          placeholder="daniyar@example.com"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(touched.email && errors.email)}
        />
        {touched.email && errors.email && (
          <span className="field-error" role="alert">
            {errors.email}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="alert-note">Strategy Note (Optional)</label>
        <textarea
          id="alert-note"
          name="note"
          rows="3"
          placeholder="e.g. Take partial profit at resistance level..."
          value={formData.note}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.note && errors.note && (
          <span className="field-error" role="alert">
            {errors.note}
          </span>
        )}
      </div>

      <button type="submit" className="btn-primary full-width" disabled={!isFormValid}>
        Save Price Alert
      </button>
    </form>
  )
}
const KZT_RATE = 480

export function formatCurrency(amountUsd, currency = 'USD') {
  if (amountUsd === null || amountUsd === undefined || Number.isNaN(Number(amountUsd))) {
    return 'N/A'
  }

  const value = currency === 'KZT' ? Number(amountUsd) * KZT_RATE : Number(amountUsd)

  if (currency === 'KZT') {
    return `${Math.round(value).toLocaleString('ru-RU')} ₸`
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 4 : 2
  }).format(value)
}

export function formatCompactNumber(num, currency = 'USD') {
  if (num === null || num === undefined || Number.isNaN(Number(num))) {
    return 'N/A'
  }
  const value = currency === 'KZT' ? Number(num) * KZT_RATE : Number(num)
  const symbol = currency === 'KZT' ? '₸' : '$'

  return `${symbol}${new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 2
  }).format(value)}`
}

export function formatPercentage(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '0.00%'
  }
  const num = Number(value)
  const sign = num > 0 ? '+' : ''
  return `${sign}${num.toFixed(2)}%`
}
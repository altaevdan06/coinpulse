import { describe, it, expect } from 'vitest'
import { formatCurrency, formatPercentage, formatCompactNumber } from '../utils/formatters'

describe('formatters utility', () => {
  it('formats USD and KZT currency properly', () => {
    expect(formatCurrency(100, 'USD')).toBe('$100.00')
    expect(formatCurrency(10, 'KZT')).toContain('₸')
    expect(formatCurrency(null, 'USD')).toBe('N/A')
  })

  it('formats percentages and compact market cap numbers', () => {
    expect(formatPercentage(5.432)).toBe('+5.43%')
    expect(formatPercentage(-2.1)).toBe('-2.10%')
    expect(formatCompactNumber(1500000, 'USD')).toBe('$1.5M')
  })
})
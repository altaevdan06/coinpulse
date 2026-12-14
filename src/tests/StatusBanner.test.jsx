import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import StatusBanner from '../components/common/StatusBanner'

describe('StatusBanner component', () => {
  it('renders error alert and triggers retry callback', () => {
    const onRetry = vi.fn()
    render(<StatusBanner type="error" message="Network timeout" onRetry={onRetry} />)

    expect(screen.getByRole('alert')).toHaveTextContent('Network timeout')
    fireEvent.click(screen.getByRole('button', { name: /try again/i }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })
})
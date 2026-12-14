import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AppProvider } from '../context/AppContext'
import Navbar from '../components/layout/Navbar'

describe('Navbar component', () => {
  it('renders all navigation links and watchlist counter', () => {
    render(
      <AppProvider>
        <MemoryRouter>
          <Navbar />
        </MemoryRouter>
      </AppProvider>
    )

    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Markets' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Watchlist/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Price Alert' })).toBeInTheDocument()
  })
})
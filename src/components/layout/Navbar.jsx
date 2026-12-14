import { NavLink, Link } from 'react-router-dom'
import { useAppContext } from '../../hooks/useAppContext'

export default function Navbar() {
  const { theme, toggleTheme, currency, toggleCurrency, watchlist } = useAppContext()

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-logo" aria-label="CoinPulse Home">
          <span className="brand-icon" aria-hidden="true">◈</span>
          Coin<span>Pulse</span>
        </Link>

        <nav aria-label="Main Navigation" className="main-nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Home
          </NavLink>
          <NavLink to="/markets" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Markets
          </NavLink>
          <NavLink to="/watchlist" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Watchlist
            <span className="nav-badge" aria-label={`${watchlist.length} saved coins`}>
              {watchlist.length}
            </span>
          </NavLink>
          <NavLink to="/alert" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Price Alert
          </NavLink>
        </nav>

        <div className="header-controls">
          <button
            type="button"
            className="control-btn"
            onClick={toggleCurrency}
            aria-label={`Switch currency, current is ${currency}`}
          >
            {currency === 'USD' ? '$ USD' : '₸ KZT'}
          </button>
          <button
            type="button"
            className="control-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </div>
      </div>
    </header>
  )
}
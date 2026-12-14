import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import MarketsPage from './pages/MarketsPage'
import StatusBanner from './components/common/StatusBanner'

const CoinDetailsPage = lazy(() => import('./pages/CoinDetailsPage'))
const WatchlistPage = lazy(() => import('./pages/WatchlistPage'))
const AlertPage = lazy(() => import('./pages/AlertPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  return (
    <AppProvider>
      <Layout>
        <Suspense fallback={<StatusBanner type="loading" message="Loading page..." />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/markets" element={<MarketsPage />} />
            <Route path="/markets/:id" element={<CoinDetailsPage />} />
            <Route path="/watchlist" element={<WatchlistPage />} />
            <Route path="/alert" element={<AlertPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </AppProvider>
  )
}
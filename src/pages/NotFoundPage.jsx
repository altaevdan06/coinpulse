import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="not-found-box">
      <span className="error-code">404</span>
      <h1>Page Not Found</h1>
      <p>The page you are looking for does not exist or has been moved.</p>
      <Link to="/" className="btn-primary">
        Return to Home
      </Link>
    </section>
  )
}
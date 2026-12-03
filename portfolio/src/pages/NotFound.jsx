import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section container">
      <h2 className="title">Page not found</h2>
      <p className="muted">That page doesn't exist.</p>
      <Link className="btn btn--primary" to="/" style={{ marginTop: '1.5rem' }}>Back to Home</Link>
    </section>
  )
}

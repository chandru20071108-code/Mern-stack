import { useMemo, useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { movies } from '../data/movies'
import Seat from '../components/Seat'
import { useAuth } from '../auth/AuthContext'
import './Pages.css'

const showtimes = ['10:30 AM', '1:45 PM', '6:30 PM', '9:45 PM']
const seatRows = ['A', 'B', 'C', 'D', 'E']
const seatNumbers = seatRows.flatMap(row => [1, 2, 3, 4, 5, 6, 7, 8].map(n => `${row}${n}`))
const initiallyBooked = ['A3', 'A4', 'B6', 'C2', 'D7', 'E4']

export default function Booking() {
  const { movieId } = useParams()
  const { user } = useAuth()
  const location = useLocation()
  const movie = movies.find(item => item.id === Number(movieId))
  const [time, setTime] = useState(showtimes[2])
  const [selected, setSelected] = useState([])
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [confirmed, setConfirmed] = useState(null)
  const [error, setError] = useState('')
  const total = selected.length * 150
  const booked = useMemo(() => new Set(initiallyBooked), [])

  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />

  if (!movie) return <main className="booking-page"><h2>Movie not found</h2><Link to="/">Back to movies</Link></main>

  function toggleSeat(seat) {
    setConfirmed(null)
    setSelected(old => old.includes(seat) ? old.filter(item => item !== seat) : [...old, seat])
  }
  function confirmBooking(e) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || selected.length === 0) {
      setError('Please enter your name, email and select at least one seat.')
      return
    }
    const reference = `CB${Math.random().toString(36).slice(2, 9).toUpperCase()}`
    const booking = { reference, movie: movie.title, time, seats: selected, total, name, email, createdAt: new Date().toISOString() }
    const previous = JSON.parse(localStorage.getItem('cinebookBookings') || '[]')
    localStorage.setItem('cinebookBookings', JSON.stringify([booking, ...previous]))
    setConfirmed(booking)
    setError('')
  }

  return <main className="booking-page">
    <Link to="/" className="back-link">← Back to movies</Link>
    <div className="booking-title"><div><p className="eyebrow">YOUR MOVIE NIGHT</p><h1>{movie.title}</h1><p className="muted">{movie.genre} · {movie.duration} min · {movie.language}</p></div><img src={movie.poster} alt={movie.title} /></div>
    <section className="booking-section"><p className="eyebrow">01 — SELECT A SHOWTIME</p><h2>Choose your show</h2>
      <div className="showtime-list">{showtimes.map(t => <button key={t} onClick={() => { setTime(t); setConfirmed(null) }} className={`showtime ${time === t ? 'active' : ''}`}>{t}</button>)}</div>
    </section>
    <section className="booking-section"><p className="eyebrow">02 — PICK YOUR SEATS</p><h2>Where would you like to sit?</h2>
      <div className="screen-label">SCREEN THIS WAY</div><div className="screen-curve"></div>
      <div className="seat-legend"><span><i></i>Available</span><span><i className="legend-selected"></i>Selected</span><span><i className="legend-booked"></i>Occupied</span></div>
      <div className="seat-layout">{seatRows.map(row => <div className="seat-row" key={row}><span className="row-label">{row}</span>{seatNumbers.filter(s => s.startsWith(row)).map(seat => <button key={seat} disabled={booked.has(seat)} onClick={() => toggleSeat(seat)} className={`seat ${booked.has(seat) ? 'occupied' : selected.includes(seat) ? 'selected' : ''}`}>{seat.slice(1)}</button>)}<span className="row-label">{row}</span></div>)}</div>
    </section>
    <section className="booking-section checkout-section"><p className="eyebrow">03 — CONFIRM YOUR BOOKING</p><h2>Your details</h2>
      <form onSubmit={confirmBooking}><div className="customer-fields"><input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" /><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" /></div>
        <div className="booking-total"><div><span>{selected.length} seat(s) selected</span><strong>₹{total}</strong><small>₹150 per ticket · Demo booking</small></div><button className="primary-btn" type="submit">Confirm booking ↗</button></div>
      </form>
      {error && <p className="notice error">{error}</p>}
      {confirmed && <div className="confirmation"><p className="eyebrow">BOOKING CONFIRMED</p><h3>You're all set, {confirmed.name}!</h3><p>Booking reference: <strong>{confirmed.reference}</strong></p><p>{confirmed.movie} · {confirmed.time} · Seats {confirmed.seats.join(', ')}</p><strong>Total paid: ₹{confirmed.total}</strong><small>This is a frontend demo. No payment was collected.</small></div>}
    </section>
  </main>
}
import { Routes, Route, Link } from 'react-router-dom'
import Movies from './pages/Movies'
import Booking from './pages/Booking'
import './App.css'

export default function App() {
  return <div className="app-shell">
    <header className="navbar">
      <Link className="logo" to="/">CINE<span>BOOK</span></Link>
      <nav><Link to="/">Movies</Link><a href="#about">About</a></nav>
      <a className="nav-cta" href="#movies">Book now</a>
    </header>
    <Routes>
      <Route path="/" element={<Movies />} />
      <Route path="/booking/:movieId" element={<Booking />} />
    </Routes>
    <footer id="about"><span className="logo">CINE<span>BOOK</span></span><span>Your cinema, your seat. © 2026</span></footer>
  </div>
}
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../data/profile.js'
import useResume, { RESUME_URL } from '../hooks/useResume.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const hasResume = useResume()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <nav className="nav__bar container" aria-label="Main">
        <Link to="/" className="logo" onClick={close}>CHANDRU<span>.DEV</span></Link>
        <button className="nav__toggle" aria-expanded={open} aria-controls="menu" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <ul id="menu" className={`nav__links ${open ? 'open' : ''}`}>
          {navLinks.map((l) => (
            <li key={l.id}><NavLink to={l.to} end={l.to === '/'} onClick={close}>{l.label}</NavLink></li>
          ))}
          <li>
            {hasResume ? (
              <a className="btn btn--primary btn--sm" href={RESUME_URL} download="Chandru_S_Resume.pdf">Download Resume</a>
            ) : (
              <button className="btn btn--ghost btn--sm" disabled title="Resume not uploaded yet. Add public/resume.pdf">Resume coming soon</button>
            )}
          </li>
        </ul>
      </nav>
    </header>
  )
}

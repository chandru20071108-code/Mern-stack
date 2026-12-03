import { Link } from 'react-router-dom'
import { navLinks } from '../data/profile.js'
import Socials from './Socials.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__sweep" aria-hidden="true" />
      <i className="footer__orb" aria-hidden="true" />
      <div className="container footer__in">
        <div>
          <Link to="/" className="logo logo--lg">CHANDRU<span>.DEV</span></Link>
          <p className="footer__tag">Full Stack Developer and AIML student from Tirunelveli.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="footer__links">
            {navLinks.map((l) => <li key={l.id}><Link to={l.to}>{l.label}</Link></li>)}
          </ul>
        </nav>
        <Socials />
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} Chandru S. All rights reserved.</p>
    </footer>
  )
}

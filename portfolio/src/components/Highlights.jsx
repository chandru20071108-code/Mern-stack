import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'

const tech = ['HTML5', 'CSS3', 'JavaScript', 'Java', 'Python', 'MySQL', 'React.js', 'Vite']

export default function Highlights() {
  return (
    <section id="highlights" className="highlights container" aria-label="Technologies and contact">
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...tech, ...tech].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>
      <Reveal className="cta glass">
        <h2>Have an idea? Let's build it.</h2>
        <p>Send me a message about a project, an internship or a collaboration.</p>
        <Link className="btn btn--primary" to="/contact">Contact Me</Link>
      </Reveal>
    </section>
  )
}

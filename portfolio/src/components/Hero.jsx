import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { roles } from '../data/profile.js'
import Socials from './Socials.jsx'
import Photo from './Photo.jsx'

function useTyping(words) {
  const [text, setText] = useState(words[0])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let w = 0
    let c = words[0].length
    let del = true
    let t
    const tick = () => {
      const word = words[w]
      c += del ? -1 : 1
      setText(word.slice(0, c))
      let wait = del ? 40 : 90
      if (!del && c === word.length) { del = true; wait = 1400 }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 300 }
      t = setTimeout(tick, wait)
    }
    t = setTimeout(tick, 1800)
    return () => clearTimeout(t)
  }, [words])
  return text
}

const chips = ['HTML', 'CSS', 'JS', 'Java', 'Python', 'SQL', 'React', 'Vite']

const scrollDown = () => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('highlights')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
}

export default function Hero() {
  const role = useTyping(roles)
  return (
    <section id="home" className="hero container" aria-labelledby="hero-title">
      <div className="hero__copy">
        <h1 id="hero-title">
          <span className="h1a">Hi, I'm</span>{' '}
          <span className="h1b grad">Chandru S.</span>
        </h1>
        <p className="hero__role" aria-label={roles.join(', ')}>
          <span aria-hidden="true">{role}</span><i className="caret" aria-hidden="true" />
        </p>
        <p className="hero__desc">
          I'm an AIML engineering student passionate about building modern web applications and exploring the intersection of software development and artificial intelligence.
        </p>
        <div className="hero__cta">
          <Link to="/projects" className="btn btn--primary">View My Projects</Link>
          <Link to="/contact" className="btn btn--ghost">Contact Me</Link>
        </div>
        <Socials />
      </div>
      <div className="hero__visual">
        <div className="spot" aria-hidden="true" />
        <div className="float">
          <div className="shield">
            <div className="shield__ticks" aria-hidden="true" />
            <div className="shield__ring" aria-hidden="true" />
            <div className="shield__body" aria-hidden="true" />
            <i className="shield__star" aria-hidden="true" />
            <Photo eager />
          </div>
        </div>
        {chips.map((c, i) => <span key={c} className={`chip chip--${i}`} aria-hidden="true">{c}</span>)}
      </div>
      <button type="button" className="scroll" onClick={scrollDown} aria-label="Scroll down"><span /></button>
    </section>
  )
}

import Reveal from './Reveal.jsx'
import Photo from './Photo.jsx'
import { Icon } from './Icons.jsx'
import { profile } from '../data/profile.js'

const learning = ['React.js', 'Vite', 'Full stack development', 'AI and machine learning']

export default function About() {
  const facts = [
    { icon: 'cgpa', label: 'CGPA', value: profile.cgpa },
    { icon: 'year', label: 'Year', value: profile.year },
    { icon: 'pin', label: 'Location', value: profile.location },
    { icon: 'repo', label: 'GitHub repositories', value: profile.githubRepos },
  ]
  return (
    <section id="about" className="section container" aria-labelledby="about-title">
      <div className="about">
        <Reveal className="portrait">
          <div className="portrait__frame"><Photo className="photo--portrait" /></div>
        </Reveal>
        <div className="about__body">
          <Reveal><h2 id="about-title" className="title">About Me</h2></Reveal>
          <Reveal delay={80}>
            <p className="about__lead">
              I'm Chandru S, a second-year B.E. Artificial Intelligence and Machine Learning student at Sri Eshwar College of Engineering, based in Tirunelveli, Tamil Nadu. I build modern web applications with HTML, CSS, JavaScript and React, and I explore how AI can solve real-world problems through projects such as FreshGuard AI and the AI Video Identifier. I'm focused on strengthening my full stack skills and turning ideas into reliable, well-designed software.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <h3 className="mini">Currently learning</h3>
            <ul className="tags">{learning.map((t) => <li key={t}>{t}</li>)}</ul>
          </Reveal>
        </div>
      </div>
      <ul className="facts">
        {facts.map((f, i) => (
          <Reveal as="li" key={f.label} delay={i * 80}>
            <div className="glass card3d fact">
              <span className="icon-tile"><Icon name={f.icon} size={22} /></span>
              <strong>{f.value}</strong>
              <span className="fact__label">{f.label}</span>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
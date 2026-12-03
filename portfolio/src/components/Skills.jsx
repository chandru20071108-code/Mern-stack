import { skills, learning } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import { Icon } from './Icons.jsx'

const key = (name) => name.toLowerCase().replace(/[^a-z]/g, '')

function Card({ s, i }) {
  return (
    <Reveal as="li" delay={i * 60}>
      <div className="glass card3d skill">
        <span className="icon-tile icon-tile--lg"><Icon name={key(s.name)} size={30} /></span>
        <h4>{s.name}</h4>
        <p>{s.note}</p>
      </div>
    </Reveal>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section container" aria-labelledby="skills-title">
      <Reveal><h2 id="skills-title" className="title">Skills</h2></Reveal>
      <ul className="grid">{skills.map((s, i) => <Card key={s.name} s={s} i={i} />)}</ul>
      <Reveal><h3 className="subtitle">Currently learning and using in projects</h3></Reveal>
      <ul className="grid grid--2">{learning.map((s, i) => <Card key={s.name} s={s} i={i} />)}</ul>
    </section>
  )
}

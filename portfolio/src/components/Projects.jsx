import { projects } from '../data/projects.js'
import Reveal from './Reveal.jsx'
import ProjectCard from './ProjectCard.jsx'

export default function Projects() {
  return (
    <section id="projects" className="section container" aria-labelledby="projects-title">
      <Reveal><h2 id="projects-title" className="title">Projects</h2></Reveal>
      <div className="projects">
        {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
      </div>
    </section>
  )
}
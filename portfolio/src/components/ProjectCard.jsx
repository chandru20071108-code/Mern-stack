import Reveal from './Reveal.jsx'
import ProjectVisual from './ProjectVisual.jsx'
import { Icon } from './Icons.jsx'
import '../projects.css'

export default function ProjectCard({ project: p, index }) {
  return (
    <Reveal as="article" className="pcard-wrap" delay={(index % 2) * 120}>
      <div className="glass pcard">
        <div className={`pcard__visual pcard__visual--${p.visual}`}>
          <ProjectVisual kind={p.visual} />
          <span className="pcard__badge">{p.category}</span>
        </div>
        <div className="pcard__body">
          <h3>{p.title}</h3>
          <p className="pcard__desc">{p.description}</p>
          <h4 className="pcard__sub">Highlights</h4>
          <ul className="pcard__list">
            {p.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
          {p.repoUrl && (
            <a className="btn btn--ghost btn--sm pcard__repo" href={p.repoUrl} target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={16} />&nbsp;GitHub
            </a>
          )}
        </div>
      </div>
    </Reveal>
  )
}
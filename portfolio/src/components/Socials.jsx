import { profile } from '../data/profile.js'
import { Icon } from './Icons.jsx'

const items = [
  { label: 'GitHub', href: profile.github, icon: 'github' },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' },
]

export default function Socials() {
  return (
    <ul className="socials">
      {items.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} profile`} title={s.label}>
            <Icon name={s.icon} size={20} />
          </a>
        </li>
      ))}
    </ul>
  )
}

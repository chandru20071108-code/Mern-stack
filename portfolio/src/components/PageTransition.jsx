import { useEffect, useLayoutEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

// One Marvel-style effect per page. All effects are original CSS/SVG (no logos or artwork).
const FX = { '/': 'shield', '/about': 'reactor', '/skills': 'thunder', '/projects': 'portal', '/contact': 'smash' }
const TITLES = { '/': 'Home', '/about': 'About', '/skills': 'Skills', '/projects': 'Projects', '/contact': 'Contact' }
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Fx({ kind }) {
  const bolt = 'M58 0 L30 92 L50 92 L24 200 L78 78 L56 78 L84 0 Z'
  return (
    <div className={`fx fx--${kind}`} aria-hidden="true">
      {kind === 'shield' && (<><div className="fx__trail" /><div className="fx__shield" /></>)}
      {kind === 'reactor' && (<><i /><i /><i /><b /><u /><u className="v" /></>)}
      {kind === 'thunder' && (
        <>
          <svg className="fx__bolt" viewBox="0 0 100 200" preserveAspectRatio="none"><path d={bolt} /></svg>
          <svg className="fx__bolt fx__bolt--2" viewBox="0 0 100 200" preserveAspectRatio="none"><path d={bolt} /></svg>
        </>
      )}
      {kind === 'portal' && (<><div className="fx__ring" /><div className="fx__ring fx__ring--2" /><div className="fx__sparks" /></>)}
      {kind === 'smash' && (<><div className="fx__wave" /><div className="fx__wave fx__wave--2" /></>)}
    </div>
  )
}

export default function PageTransition() {
  const { pathname } = useLocation()
  const kind = FX[pathname] || 'shield'
  const [playing, setPlaying] = useState(false)

  useLayoutEffect(() => {
    if (calm()) return undefined
    setPlaying(true)
    const t = setTimeout(() => setPlaying(false), 1150)
    return () => clearTimeout(t)
  }, [pathname])

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${TITLES[pathname] || 'Page not found'} | Chandru S`
  }, [pathname])

  return (
    <>
      {playing && <Fx key={pathname} kind={kind} />}
      <div key={pathname} className={`page page--${kind}`}><Outlet /></div>
    </>
  )
}

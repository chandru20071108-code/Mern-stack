import { useEffect, useRef } from 'react'

// Lightweight drifting star particles. Pauses when the tab is hidden; static with reduced motion.
export default function StarField() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, stars = [], raf = 0
    const tints = ['220,230,242', '220,230,242', '120,175,255', '255,120,130']

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = window.innerWidth; H = window.innerHeight
      c.width = W * dpr; c.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(110, (W * H) / 15000))
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.2 + 0.3,
        v: Math.random() * 0.12 + 0.03, p: Math.random() * 6.28, c: tints[(Math.random() * 4) | 0],
      }))
    }
    const draw = (t) => {
      ctx.clearRect(0, 0, W, H)
      for (const s of stars) {
        if (!calm) { s.y -= s.v; if (s.y < -2) { s.y = H + 2; s.x = Math.random() * W } }
        const a = calm ? 0.55 : 0.3 + 0.35 * Math.sin(t / 900 + s.p)
        ctx.fillStyle = `rgba(${s.c},${a})`
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fill()
      }
      if (!calm) raf = requestAnimationFrame(draw)
    }
    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !calm) raf = requestAnimationFrame(draw)
    }
    const onResize = () => { init(); if (calm) draw(0) }

    init()
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])
  return <canvas ref={ref} className="stars" aria-hidden="true" />
}

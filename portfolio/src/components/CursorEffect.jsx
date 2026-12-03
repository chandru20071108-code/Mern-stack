import { useEffect } from 'react'

// Pointer -> CSS variables (no cursor dot):
// --mx/--my page glow, --ex/--ey hero shield tilt, --x/--y card spotlight, --rx/--ry card tilt.
// Card tilt is measured on the card's fixed parent (not the tilted card itself) and is held flat
// over buttons and links, so cards never jitter under the cursor.
export default function CursorEffect() {
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || calm) return undefined
    const root = document.documentElement
    let raf = 0
    let last = null
    const apply = () => {
      raf = 0
      const e = last
      root.style.setProperty('--mx', `${e.clientX}px`)
      root.style.setProperty('--my', `${e.clientY}px`)
      root.style.setProperty('--ex', ((e.clientX / window.innerWidth) - 0.5) * 2)
      root.style.setProperty('--ey', ((e.clientY / window.innerHeight) - 0.5) * 2)
      const t = e.target instanceof Element ? e.target : null
      const card = t && t.closest('.glass')
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--x', `${e.clientX - r.left}px`)
        card.style.setProperty('--y', `${e.clientY - r.top}px`)
        const h = (card.parentElement || card).getBoundingClientRect()
        const onControl = !!t.closest('a, button, input, textarea')
        card.style.setProperty('--rx', onControl ? 0 : ((e.clientX - h.left) / h.width) * 2 - 1)
        card.style.setProperty('--ry', onControl ? 0 : ((e.clientY - h.top) / h.height) * 2 - 1)
      }
    }
    const onMove = (e) => { last = e; if (!raf) raf = requestAnimationFrame(apply) }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf) }
  }, [])
  return null
}
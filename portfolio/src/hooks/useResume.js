import { useEffect, useState } from 'react'

export const RESUME_URL = `${import.meta.env.BASE_URL}resume.pdf`

// True only when a real PDF is deployed (SPA fallbacks return HTML, not a PDF).
export default function useResume() {
  const [available, setAvailable] = useState(false)
  useEffect(() => {
    let live = true
    fetch(RESUME_URL, { method: 'HEAD' })
      .then((r) => live && setAvailable(r.ok && (r.headers.get('content-type') || '').includes('pdf')))
      .catch(() => live && setAvailable(false))
    return () => { live = false }
  }, [])
  return available
}

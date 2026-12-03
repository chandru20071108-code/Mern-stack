import { useState } from 'react'

// Shows /public/images/photo.jpg, with a monogram fallback if the file is missing.
export default function Photo({ className = '', eager = false }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return <div className={`photo photo--empty ${className}`} role="img" aria-label="Photo placeholder. Add public/images/photo.jpg">CS</div>
  }
  return (
    <img className={`photo ${className}`} src={`${import.meta.env.BASE_URL}images/photo.jpg`} alt="Chandru S"
      width="900" height="900" loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
  )
}

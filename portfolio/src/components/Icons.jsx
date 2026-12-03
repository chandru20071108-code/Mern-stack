const icons = {
  // interface
  cgpa: { node: <path d="M12 15a6 6 0 100-12 6 6 0 000 12zM8.5 13.5L7 22l5-3 5 3-1.5-8.5" /> },
  year: { node: <path d="M4 7a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2zM4 10h16M8 3v4M16 3v4" /> },
  pin: { node: <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" /> },
  repo: { node: <path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11M9 8h6" /> },
  mail: { node: <path d="M4 6h16v12H4zM4 7l8 6 8-6" /> },
  // brands (filled)
  github: { box: '0 0 16 16', fill: true, node: <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /> },
  linkedin: { fill: true, node: <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z" /> },
  // technologies (stylised glyphs)
  html: { node: <path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" /> },
  css: { node: <path d="M9 4C7 4 6 5 6 7v2c0 1-.5 2-2 3 1.5 1 2 2 2 3v2c0 2 1 3 3 3M15 4c2 0 3 1 3 3v2c0 1 .5 2 2 3-1.5 1-2 2-2 3v2c0 2-1 3-3 3" /> },
  javascript: { node: <><rect x="4" y="4" width="16" height="16" rx="2.5" /><text x="12" y="16.3" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="currentColor" stroke="none" fontFamily="Space Grotesk, sans-serif">JS</text></> },
  java: { node: <path d="M5 11h11v4a4 4 0 01-4 4H9a4 4 0 01-4-4zM16 12h1.5a2 2 0 010 4H16M8 4c-1 1.5 1 2 0 3.5M12 3c-1 1.5 1 2 0 4" /> },
  python: { node: <><rect x="4" y="4" width="16" height="16" rx="5" /><text x="12" y="16.3" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="currentColor" stroke="none" fontFamily="Space Grotesk, sans-serif">Py</text></> },
  mysql: { node: <><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></> },
  reactjs: { node: <><circle cx="12" cy="12" r="1.8" fill="currentColor" /><ellipse cx="12" cy="12" rx="9" ry="3.6" /><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" /></> },
  vite: { node: <path d="M13 3L5 13.5h6L10 21l8-10.5h-6z" /> },
}

export function Icon({ name, size = 24 }) {
  const i = icons[name]
  if (!i) return null
  return (
    <svg viewBox={i.box || '0 0 24 24'} width={size} height={size} aria-hidden="true" focusable="false"
      fill={i.fill ? 'currentColor' : 'none'} stroke={i.fill ? 'none' : 'currentColor'}
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{i.node}</svg>
  )
}

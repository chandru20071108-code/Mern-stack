const seats = Array.from({ length: 45 }, (_, i) => ({ r: Math.floor(i / 9), c: i % 9 }))
const selected = ['2-3', '2-4']

const art = {
  // AI Video Identifier: video frame, face analysis box, scan line, timeline
  video: (
    <>
      <rect x="28" y="22" width="344" height="176" rx="14" fill="rgba(255,255,255,.04)" stroke="#DCE6F2" strokeOpacity=".5" />
      <g fill="none" stroke="#1677FF" strokeOpacity=".75" strokeWidth="1.5">
        <circle cx="200" cy="104" r="40" />
        <path d="M170 92h60M172 118q28 22 56 0M200 80v48" strokeOpacity=".4" />
      </g>
      {[[184, 96], [216, 96], [200, 112], [186, 124], [214, 124]].map(([x, y], i) => (
        <circle key={i} className="a-node" cx={x} cy={y} r="3" fill="#DCE6F2" style={{ animationDelay: `${i * 0.3}s` }} />
      ))}
      <path className="a-pulse" d="M150 70v-16h16M250 70v-16h-16M150 138v16h16M250 138v16h-16" fill="none" stroke="#E63946" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect className="a-scan" x="36" y="40" width="328" height="3" rx="2" fill="#E63946" fillOpacity=".8" />
      <rect x="28" y="214" width="344" height="8" rx="4" fill="rgba(220,230,242,.14)" />
      <rect x="28" y="214" width="190" height="8" rx="4" fill="#1677FF" />
      <rect x="132" y="214" width="26" height="8" rx="4" fill="#E63946" />
      <circle cx="218" cy="218" r="7" fill="#fff" />
    </>
  ),
  // FreshGuard AI: food tray scanned by a camera, with temperature and gas sensors
  sensor: (
    <>
      <g className="a-flow" fill="none" stroke="#2ee6a6" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="4 5">
        <path d="M95 62 C130 62 150 90 175 110" /><path d="M305 62 C270 62 250 90 225 110" /><path d="M200 54 V92" />
      </g>
      <rect x="28" y="38" width="76" height="40" rx="9" fill="rgba(46,230,166,.08)" stroke="#2ee6a6" strokeOpacity=".7" />
      <path d="M46 48v18" stroke="#DCE6F2" strokeWidth="2" strokeLinecap="round" /><circle cx="46" cy="68" r="4" fill="#E63946" />
      <text x="58" y="60" fill="#DCE6F2" fontSize="11" fontWeight="600">DHT22</text>
      <rect x="296" y="38" width="76" height="40" rx="9" fill="rgba(22,119,255,.1)" stroke="#1677FF" strokeOpacity=".8" />
      <g className="a-pulse" fill="none" stroke="#DCE6F2" strokeWidth="1.6" strokeLinecap="round"><path d="M312 52q4-5 8 0t8 0" /><path d="M312 64q4-5 8 0t8 0" /></g>
      <text x="334" y="62" fill="#DCE6F2" fontSize="10" fontWeight="600">MQ-135</text>
      <circle cx="200" cy="38" r="17" fill="#06121f" stroke="#DCE6F2" strokeOpacity=".8" strokeWidth="1.5" />
      <circle cx="200" cy="38" r="7" fill="#1677FF" /><circle cx="197" cy="35" r="2" fill="#fff" />
      <rect x="125" y="100" width="150" height="104" rx="16" fill="rgba(255,255,255,.04)" stroke="#DCE6F2" strokeOpacity=".5" />
      <circle cx="200" cy="158" r="30" fill="url(#fgApple)" />
      <path d="M200 128c0-10 6-16 14-18-1 9-6 15-14 18z" fill="#2ee6a6" />
      <defs><radialGradient id="fgApple" cx="35%" cy="30%"><stop offset="0" stopColor="#ff7b86" /><stop offset="1" stopColor="#c1121f" /></radialGradient></defs>
      <rect className="a-scan" x="131" y="104" width="138" height="3" rx="2" fill="#2ee6a6" />
      <path className="a-trace" d="M20 232h60l12-20 14 36 14-30 10 14h270" fill="none" stroke="#1677FF" strokeWidth="2" strokeLinejoin="round" />
    </>
  ),
  // Movie Ticket Booking: cinema screen and seat map
  movie: (
    <>
      <path d="M52 62Q200 20 348 62" fill="none" stroke="#1677FF" strokeOpacity=".45" strokeWidth="12" strokeLinecap="round" />
      <path d="M40 54Q200 8 360 54" fill="none" stroke="#DCE6F2" strokeOpacity=".85" strokeWidth="3" strokeLinecap="round" />
      {seats.map(({ r, c }) => {
        const id = `${r}-${c}`
        const taken = (r * 7 + c * 3) % 5 === 0 && !selected.includes(id)
        const pick = selected.includes(id)
        const hot = id === '3-5'
        return (
          <rect key={id} className={hot ? 'a-pulse' : undefined} x={58 + c * 34} y={92 + r * 26} width="24" height="18" rx="6"
            fill={hot ? '#E63946' : pick ? '#1677FF' : taken ? 'rgba(220,230,242,.14)' : 'none'}
            stroke={taken || hot || pick ? 'none' : '#DCE6F2'} strokeOpacity=".45" />
        )
      })}
    </>
  ),
  // URL Shortener: long link compressed into a short one across a network
  link: (
    <>
      <g stroke="#DCE6F2" strokeOpacity=".16">
        <path d="M40 200L120 150 210 190 300 130 365 175M120 150L210 70 300 130M210 70L365 40" fill="none" />
      </g>
      {[[40, 200], [120, 150], [210, 190], [300, 130], [365, 175], [210, 70], [365, 40]].map(([x, y], i) => (
        <circle key={i} className="a-node" cx={x} cy={y} r="5" fill="#1677FF" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      <rect x="24" y="90" width="260" height="34" rx="17" fill="rgba(255,255,255,.05)" stroke="#DCE6F2" strokeOpacity=".7" />
      <g fill="#DCE6F2" fillOpacity=".55"><rect x="42" y="103" width="90" height="8" rx="4" /><rect x="140" y="103" width="60" height="8" rx="4" /><rect x="208" y="103" width="58" height="8" rx="4" /></g>
      <g className="a-chev" fill="none" stroke="#E63946" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M150 140l14 14 14-14" /><path d="M150 156l14 14 14-14" />
      </g>
      <rect x="130" y="186" width="130" height="36" rx="18" fill="#E63946" />
      <rect x="150" y="200" width="56" height="8" rx="4" fill="#fff" fillOpacity=".9" />
      <circle cx="238" cy="204" r="6" fill="#fff" />
    </>
  ),
}

export default function ProjectVisual({ kind }) {
  return (
    <svg className="pvisual" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">{art[kind]}</svg>
  )
}
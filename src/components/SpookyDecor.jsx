/** Purely visual floating ghosts, pumpkins, bats and stars. No logic. */

export function GhostSvg({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 72" aria-hidden="true" focusable="false">
      <path
        d="M8 66V30C8 14 18 4 32 4s24 10 24 26v36l-8-7-8 7-8-7-8 7-8-7z"
        fill="#f3eaff"
      />
      <ellipse cx="23" cy="30" rx="4" ry="5.5" fill="#1d1232" />
      <ellipse cx="41" cy="30" rx="4" ry="5.5" fill="#1d1232" />
      <ellipse cx="32" cy="43" rx="4" ry="5" fill="#ff8a1f" />
    </svg>
  )
}

export function PumpkinSvg({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 72 64" aria-hidden="true" focusable="false">
      <path d="M34 12c0-6 3-9 8-10 0 5-2 8-5 10z" fill="#5bd36a" />
      <ellipse cx="36" cy="38" rx="31" ry="24" fill="#ff8a1f" />
      <ellipse cx="22" cy="38" rx="12" ry="23" fill="#ff9f43" opacity="0.75" />
      <ellipse cx="50" cy="38" rx="12" ry="23" fill="#e8700a" opacity="0.7" />
      <path d="M20 30l8 6-9 2zM52 30l-8 6 9 2z" fill="#2a1200" />
      <path d="M24 46q12 10 24 0l-4-3-4 4-4-4-4 4-4-4z" fill="#2a1200" />
    </svg>
  )
}

function BatSvg({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 32" aria-hidden="true" focusable="false">
      <path
        d="M32 10c3 0 4 3 6 3 3-5 9-9 18-8-4 3-5 7-4 11-3-1-6 0-8 3-2-2-4-1-6 3-1-2-3-3-6-3s-5 1-6 3c-2-4-4-5-6-3-2-3-5-4-8-3 1-4 0-8-4-11 9-1 15 3 18 8 2 0 3-3 6-3z"
        fill="#a56bff"
      />
    </svg>
  )
}

const FLOATERS = [
  { type: 'ghost', style: { left: '4%', top: '14%', '--size': '58px', '--dur': '9s', '--delay': '0s', '--op': 0.16 } },
  { type: 'ghost', style: { right: '5%', top: '38%', '--size': '78px', '--dur': '12s', '--delay': '-4s', '--op': 0.12 } },
  { type: 'ghost', style: { left: '12%', bottom: '10%', '--size': '48px', '--dur': '10s', '--delay': '-2s', '--op': 0.14 } },
  { type: 'pumpkin', style: { right: '9%', top: '8%', '--size': '62px', '--dur': '8s', '--delay': '-1s', '--op': 0.2 } },
  { type: 'pumpkin', style: { left: '3%', top: '58%', '--size': '70px', '--dur': '11s', '--delay': '-5s', '--op': 0.16 } },
  { type: 'pumpkin', style: { right: '6%', bottom: '6%', '--size': '54px', '--dur': '9s', '--delay': '-3s', '--op': 0.18 } },
  { type: 'bat', style: { left: '30%', top: '5%', '--size': '40px', '--dur': '14s', '--delay': '-2s', '--op': 0.3 } },
  { type: 'bat', style: { right: '28%', top: '22%', '--size': '30px', '--dur': '16s', '--delay': '-8s', '--op': 0.25 } },
]

const STARS = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  delay: `${-(i % 7) * 0.6}s`,
  size: 2 + (i % 3),
}))

export default function SpookyDecor() {
  return (
    <div className="decor" aria-hidden="true">
      <div className="moon" />
      {STARS.map((s, i) => (
        <span
          key={i}
          className="star"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }}
        />
      ))}
      {FLOATERS.map((f, i) => (
        <div key={i} className={`floater floater-${f.type}`} style={f.style}>
          {f.type === 'ghost' && <GhostSvg />}
          {f.type === 'pumpkin' && <PumpkinSvg />}
          {f.type === 'bat' && <BatSvg />}
        </div>
      ))}
      <div className="fog fog-a" />
      <div className="fog fog-b" />
    </div>
  )
}

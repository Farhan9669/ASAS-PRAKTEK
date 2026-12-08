import { useEffect, useRef, useState } from 'react'
import { STATIONS, LABELS, overall } from '../data.js'

export default function RiverMap({ cur, onPick }) {
  const pathRef = useRef(null)
  const [pos, setPos] = useState({})

  // Letakkan titik pantau di sepanjang garis sungai
  useEffect(() => {
    const path = pathRef.current
    const len = path.getTotalLength()
    const next = {}
    for (const [k, s] of Object.entries(STATIONS)) {
      const pt = path.getPointAtLength(len * s.f)
      next[k] = { x: pt.x, y: pt.y }
    }
    setPos(next)
  }, [])

  return (
    <div className="map" id="peta">
      <svg viewBox="0 0 1000 230" role="group" aria-label="Peta titik pantau sungai dari hulu ke hilir">
        <path ref={pathRef} id="rv" className="river" d="M20,150 C170,50 280,230 450,140 S720,50 860,140 S960,190 985,160" />
        <use href="#rv" className="flow" />
        {Object.entries(STATIONS).map(([k, s]) => {
          const p = pos[k]
          if (!p) return null
          const o = overall(s)
          return (
            <g
              key={k}
              className={`st s${o}`}
              tabIndex={0}
              role="button"
              aria-label={`Titik ${s.n}, status ${LABELS[o]}`}
              onClick={() => onPick(k)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onPick(k)
                }
              }}
            >
              {k === cur && <circle className="ring" cx={p.x} cy={p.y} r="24" />}
              <circle className="d" cx={p.x} cy={p.y} r="14" />
              <text x={p.x} y={p.y + 46}>{s.n}</text>
              <text className="t2" x={p.x} y={p.y + 64}>{LABELS[o]}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
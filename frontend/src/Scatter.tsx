import { useState } from 'react'
import type { Point, PointsJson } from './types'

interface Props {
  layer: number
  pairs: PointsJson['pairs']
  projection: PointsJson['projection']
}

function closestLayer(projection: Record<string, Point[]>, target: number): Point[] {
  const keys = Object.keys(projection).map(Number)
  if (keys.length === 0) return []
  const closest = keys.reduce((a, b) => Math.abs(b - target) < Math.abs(a - target) ? b : a)
  return projection[String(closest)]
}

export function Scatter({ layer, pairs, projection }: Props) {
  const [hovered, setHovered] = useState<{ pair_idx: number; lang: 'eng' | 'nob' } | null>(null)

  const points = projection[String(layer)] ?? closestLayer(projection, layer)
  const byPair: Record<number, { eng?: Point; nob?: Point }> = {}
  for (const p of points) {
    if (!byPair[p.pair_idx]) byPair[p.pair_idx] = {}
    byPair[p.pair_idx][p.lang] = p
  }
  const entries = Object.entries(byPair)

  const hoveredPair = hovered ? pairs[hovered.pair_idx] : null
  const isEng = hovered?.lang === 'eng'

  return (
    <div className="scatter">
      <div className={`scatter-card ${hoveredPair ? 'active' : ''}`}>
        {hoveredPair ? (
          <>
            <div className="card-label">{isEng ? 'Engelsk' : 'Norsk'}</div>
            <div className="card-primary">{isEng ? hoveredPair.eng : hoveredPair.nob}</div>
            <div className="card-secondary">{isEng ? hoveredPair.nob : hoveredPair.eng}</div>
          </>
        ) : (
          <div className="card-hint">Hold over et punkt for å lese avsnittet.</div>
        )}
      </div>

      <svg viewBox="-1.15 -1.15 2.3 2.3" preserveAspectRatio="xMidYMid meet">
        {entries.map(([idx, { eng, nob }]) => {
          if (!eng || !nob) return null
          const i = Number(idx)
          const active = hovered?.pair_idx === i
          return (
            <line
              key={`line-${idx}`}
              className="pair-line"
              x1={eng.x}
              y1={-eng.y}
              x2={nob.x}
              y2={-nob.y}
              stroke={active ? '#111' : '#c9c9c9'}
              strokeWidth={active ? 0.006 : 0.004}
            />
          )
        })}
        {entries.map(([idx, { nob }]) => {
          if (!nob) return null
          const i = Number(idx)
          const active = hovered?.pair_idx === i && hovered?.lang === 'nob'
          return (
            <circle
              key={`nob-${idx}`}
              className="point"
              cx={nob.x}
              cy={-nob.y}
              r={active ? 0.032 : 0.018}
              fill="white"
              stroke="#111"
              strokeWidth="0.006"
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHovered({ pair_idx: i, lang: 'nob' })}
              onMouseLeave={() => setHovered(null)}
            />
          )
        })}
        {entries.map(([idx, { eng }]) => {
          if (!eng) return null
          const i = Number(idx)
          const active = hovered?.pair_idx === i && hovered?.lang === 'eng'
          return (
            <circle
              key={`eng-${idx}`}
              className="point"
              cx={eng.x}
              cy={-eng.y}
              r={active ? 0.032 : 0.018}
              fill="#111"
              stroke="none"
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHovered({ pair_idx: i, lang: 'eng' })}
              onMouseLeave={() => setHovered(null)}
            />
          )
        })}
      </svg>
    </div>
  )
}

import { useMemo } from 'react'
import type { PointsJson } from './types'

interface Props {
  data: PointsJson['alignment']
  highlightLayer: number
  nLayers: number
}

const W = 560, H = 240
const PAD = { top: 16, right: 16, bottom: 36, left: 48 }
const IW = W - PAD.left - PAD.right
const IH = H - PAD.top - PAD.bottom

const xScale = (layer: number, nLayers: number) => PAD.left + (layer / (nLayers - 1)) * IW

function niceTicks(lo: number, hi: number, count = 5): number[] {
  const step = (hi - lo) / (count - 1)
  const mag = Math.pow(10, Math.floor(Math.log10(step)))
  const niceStep = Math.ceil(step / mag) * mag
  const start = Math.ceil(lo / niceStep) * niceStep
  const ticks: number[] = []
  for (let v = start; v <= hi + 1e-9; v += niceStep) ticks.push(Number(v.toFixed(6)))
  return ticks
}

export function Alignment({ data, highlightLayer, nLayers }: Props) {
  const { pairPoints, randPoints, ticks, yScale, currentPair, currentRand } = useMemo(() => {
    const allVals = data.flatMap((d) => [d.pair, d.random])
    const yMin = Math.min(...allVals)
    const yMax = Math.max(...allVals)
    const yPad = (yMax - yMin) * 0.1
    const lo = yMin - yPad
    const hi = yMax + yPad
    const ys = (v: number) => PAD.top + (1 - (v - lo) / (hi - lo)) * IH
    const closest = data.reduce((a, b) =>
      Math.abs(b.layer - highlightLayer) < Math.abs(a.layer - highlightLayer) ? b : a,
    )
    return {
      yScale: ys,
      ticks: niceTicks(yMin, yMax, 4),
      pairPoints: data.map((d) => `${xScale(d.layer, nLayers)},${ys(d.pair)}`).join(' '),
      randPoints: data.map((d) => `${xScale(d.layer, nLayers)},${ys(d.random)}`).join(' '),
      currentPair: ys(closest.pair),
      currentRand: ys(closest.random),
    }
  }, [data, nLayers, highlightLayer])

  const hx = xScale(highlightLayer, nLayers)

  return (
    <div className="alignment">
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', overflow: 'visible' }}>
        {ticks.map((v) => (
          <line
            key={`grid-${v}`}
            x1={PAD.left}
            y1={yScale(v)}
            x2={PAD.left + IW}
            y2={yScale(v)}
            stroke="#ececec"
            strokeWidth="1"
          />
        ))}

        {ticks.map((v) => (
          <text
            key={`tick-${v}`}
            x={PAD.left - 10}
            y={yScale(v) + 4}
            textAnchor="end"
            fill="#888"
            style={{ fontSize: 11 }}
          >
            {v.toFixed(2)}
          </text>
        ))}

        <text x={PAD.left + IW / 2} y={H - 6} textAnchor="middle" fill="#888" style={{ fontSize: 11 }}>
          lag
        </text>
        <text x={0} y={PAD.top - 6} fill="#888" style={{ fontSize: 11 }}>
          kosinuslikhet
        </text>

        <polyline points={randPoints} fill="none" stroke="#111" strokeWidth="1.25" strokeDasharray="4 3" opacity="0.7" />
        <polyline points={pairPoints} fill="none" stroke="#111" strokeWidth="1.75" />

        <line
          className="highlight-line"
          x1={hx}
          y1={PAD.top}
          x2={hx}
          y2={PAD.top + IH}
          stroke="#111"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <circle cx={hx} cy={currentPair} r="3.5" fill="#111" />
        <circle cx={hx} cy={currentRand} r="3" fill="#fff" stroke="#111" strokeWidth="1" />
      </svg>

      <div className="alignment-legend">
        <span>
          <svg width="22" height="10">
            <line x1="0" y1="5" x2="22" y2="5" stroke="#111" strokeWidth="1.75" />
          </svg>
          oversettelsespar
        </span>
        <span>
          <svg width="22" height="10">
            <line x1="0" y1="5" x2="22" y2="5" stroke="#111" strokeWidth="1.25" strokeDasharray="4 3" />
          </svg>
          tilfeldige par
        </span>
      </div>
    </div>
  )
}

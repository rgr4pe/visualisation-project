import { useState, useEffect } from 'react'
import { LayerContext } from './LayerContext'
import { Scatter } from './Scatter'
import { Alignment } from './Alignment'
import Story from './story.mdx'
import type { PointsJson } from './types'

export default function App() {
  const [data, setData] = useState<PointsJson | null>(null)
  const [currentLayer, setCurrentLayer] = useState(0)

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/points.json`).then((r) => r.json()).then(setData).catch(console.error)
  }, [])

  const nLayers = data?.n_layers ?? 0

  return (
    <LayerContext.Provider value={{ currentLayer, setCurrentLayer, nLayers }}>
      <div className="page">
        <div className="prose-col">
          <Story />
        </div>

        <div className="viz-col">
          <div className="viz-inner">
            {data ? (
              <>
                <div className="scatter-wrap">
                  <Scatter
                    layer={currentLayer}
                    pairs={data.pairs}
                    projection={data.projection}
                  />
                </div>
                <div className="alignment-wrap">
                  <Alignment
                    data={data.alignment}
                    highlightLayer={currentLayer}
                    nLayers={nLayers}
                  />
                </div>
              </>
            ) : (
              <p className="ui loading">Laster…</p>
            )}
          </div>
        </div>
      </div>
    </LayerContext.Provider>
  )
}

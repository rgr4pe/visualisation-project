import { useLayerContext } from './LayerContext'

const KEY_LAYERS = [0, 5, 10, 19, 36]

export function LayerSlider() {
  const { currentLayer, setCurrentLayer, nLayers } = useLayerContext()
  if (nLayers === 0) return null
  const max = nLayers - 1
  return (
    <div className="slider-wrap">
      <div className="slider-row">
        <input
          type="range"
          min={0}
          max={max}
          value={currentLayer}
          onChange={(e) => setCurrentLayer(Number(e.target.value))}
        />
        <span className="slider-value">Lag {currentLayer} / {max}</span>
      </div>
      <div className="slider-ticks">
        {KEY_LAYERS.filter((l) => l <= max).map((l) => (
          <button
            key={l}
            onClick={() => setCurrentLayer(l)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'inherit',
              font: 'inherit',
              padding: 0,
            }}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  )
}

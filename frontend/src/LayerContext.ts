import { createContext, useContext } from 'react'

export type LayerContextValue = {
  currentLayer: number
  setCurrentLayer: (layer: number) => void
  nLayers: number
}

export const LayerContext = createContext<LayerContextValue>({
  currentLayer: 0,
  setCurrentLayer: () => {},
  nLayers: 0,
})

export const useLayerContext = () => useContext(LayerContext)

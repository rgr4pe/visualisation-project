import { Scrollama, Step as ScrollStep } from 'react-scrollama'
import { useLayerContext } from './LayerContext'

interface Props {
  layer: number
  children: React.ReactNode
}

export function Step({ layer, children }: Props) {
  const { setCurrentLayer } = useLayerContext()
  return (
    <Scrollama onStepEnter={() => setCurrentLayer(layer)} offset={0.5}>
      <ScrollStep data={layer}>
        <section className="step prose">
          <div className="step-marker">Lag {layer}</div>
          {children}
        </section>
      </ScrollStep>
    </Scrollama>
  )
}

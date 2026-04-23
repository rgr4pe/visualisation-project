declare module 'react-scrollama' {
  import type { ReactNode } from 'react'

  interface StepEnterArgs<T = unknown> {
    data: T
    element: Element
    direction: 'up' | 'down'
  }

  interface ScrollamaProps {
    onStepEnter?: (args: StepEnterArgs) => void
    onStepExit?: (args: StepEnterArgs) => void
    offset?: number
    debug?: boolean
    children: ReactNode
  }

  interface StepProps {
    data?: unknown
    children: ReactNode
  }

  export function Scrollama(props: ScrollamaProps): JSX.Element
  export function Step(props: StepProps): JSX.Element
}

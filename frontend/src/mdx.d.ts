declare module '*.mdx' {
  import type { ComponentPropsWithoutRef } from 'react'
  const MDXComponent: (props: ComponentPropsWithoutRef<'div'>) => JSX.Element
  export default MDXComponent
}

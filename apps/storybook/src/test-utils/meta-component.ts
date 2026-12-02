import type { ComponentType } from 'react'

/**
 * Hands a component to a story meta whose args are wider than its props
 * (scenario controls, handlers): Storybook reads `component` for the docs
 * props table only, and the meta's args type is inferred from the context.
 */
export const metaComponent = <TArgs>(component: unknown) =>
  component as ComponentType<TArgs>

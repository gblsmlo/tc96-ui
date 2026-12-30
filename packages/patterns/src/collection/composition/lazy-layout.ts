import { type ComponentType, lazy } from 'react'

// `lazy` drops the generic signature of a layout, so the cast restores it for JSX.
export function lazyLayout<TComponent>(
  load: () => Promise<TComponent>,
): TComponent {
  return lazy(async () => ({
    default: (await load()) as unknown as ComponentType,
  })) as unknown as TComponent
}

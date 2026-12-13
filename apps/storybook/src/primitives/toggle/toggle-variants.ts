import type { Toggle } from '@tc96/primitives/toggle'
import type { ComponentProps } from 'react'

type ToggleProps = ComponentProps<typeof Toggle>

export type ToggleSizeName = NonNullable<ToggleProps['size']>

export const toggleSizeNames = [
  'sm',
  'default',
  'lg',
] as const satisfies readonly ToggleSizeName[]

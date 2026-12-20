import type { CollectionToolbarMode } from '@tc96/patterns'
import type { ButtonProps } from '@tc96/primitives/button'

export const toolbarModeNames = [
  'default',
  'plain',
] as const satisfies readonly CollectionToolbarMode[]

export type ToolbarModeName = (typeof toolbarModeNames)[number]

export const leftContents = ['switcher', 'heading', 'search', 'none'] as const

export type LeftContent = (typeof leftContents)[number]

export const centerContents = ['none', 'search'] as const

export type CenterContent = (typeof centerContents)[number]

export const rightContents = [
  'settings-and-action',
  'settings',
  'action',
  'none',
] as const

export type RightContent = (typeof rightContents)[number]

export type SwitcherVariantName = NonNullable<ButtonProps['variant']>

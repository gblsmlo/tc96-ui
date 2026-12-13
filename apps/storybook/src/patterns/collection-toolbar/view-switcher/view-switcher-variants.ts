import type { ViewSwitcherMenuProps } from '@tc96/patterns'

export type SwitcherVariantName = NonNullable<ViewSwitcherMenuProps['variant']>

export const switcherVariantNames = [
  'default',
  'ghost',
] as const satisfies readonly SwitcherVariantName[]

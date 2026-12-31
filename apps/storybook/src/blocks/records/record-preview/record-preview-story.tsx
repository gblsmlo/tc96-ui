import { fn } from 'storybook/test'

export const recordPreviewArgs = {
  onExpand: fn(),
  onOpenChange: fn(),
  onValueChange: fn(),
  open: true,
  status: 'ready',
  timeZone: 'America/Sao_Paulo',
  variant: 'card',
} as const

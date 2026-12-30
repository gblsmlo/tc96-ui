import type { StatusBadgeProps } from '@tc96/patterns'

export const statusBadgeControls = {
  include: ['status', 'size', 'children'] satisfies (keyof StatusBadgeProps)[],
}

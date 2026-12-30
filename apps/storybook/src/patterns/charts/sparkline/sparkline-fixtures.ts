import type { SparklineProps } from '@tc96/patterns'

export const trend = [42, 45, 44, 51, 49, 56, 61, 58, 66]

export const sparklineArgs = { className: 'w-40', points: trend }

export const sparklineControls = {
  include: [
    'filled',
    'color',
    'height',
    'ariaLabel',
  ] satisfies (keyof SparklineProps)[],
}

import type { ProgressRingProps } from '@tc96/patterns'

export const progressRingArgs = {
  children: <span className="font-semibold text-xl tabular-nums">72%</span>,
  className: 'size-28',
  ratio: 0.72,
  strokeWidth: 8,
} satisfies ProgressRingProps

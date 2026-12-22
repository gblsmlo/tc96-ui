export const durations = {
  fast: '150ms',
  normal: '250ms',
  medium: '400ms',
  slow: '600ms',
} as const

export const easings = {
  out: 'cubic-bezier(0.16, 1, 0.3, 1)',
  in: 'cubic-bezier(0.55, 0, 1, 0.45)',
  'in-out': 'cubic-bezier(0.65, 0, 0.35, 1)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const

export type Duration = keyof typeof durations
export type Easing = keyof typeof easings

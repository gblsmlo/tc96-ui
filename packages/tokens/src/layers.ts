export const layers = {
  overlay: '50',
  toast: '60',
} as const

export type Layer = keyof typeof layers

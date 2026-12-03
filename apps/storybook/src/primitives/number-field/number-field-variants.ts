export const numberFieldSizeNames = ['sm', 'default', 'lg'] as const

export type NumberFieldSizeName = (typeof numberFieldSizeNames)[number]

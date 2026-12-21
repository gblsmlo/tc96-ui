export const textAlignNames = [
  'center',
  'end',
  'justify',
  'left',
  'right',
  'start',
] as const
export type TextAlign = (typeof textAlignNames)[number]

export const textFamilyNames = ['heading', 'mono', 'sans'] as const
export type TextFamily = (typeof textFamilyNames)[number]

export const textForegroundNames = [
  'base',
  'destructive',
  'inherit',
  'muted',
] as const
export type TextForeground = (typeof textForegroundNames)[number]

export const textLeadingNames = [
  'loose',
  'none',
  'normal',
  'relaxed',
  'snug',
  'tight',
] as const
export type TextLeading = (typeof textLeadingNames)[number]

export const textSizeNames = [
  'xs',
  'sm',
  'base',
  'lg',
  'xl',
  '2xl',
  '3xl',
  '4xl',
  '5xl',
  '6xl',
  '7xl',
  '8xl',
] as const
export type TextSizeName = (typeof textSizeNames)[number]

export const textTrackingNames = [
  'normal',
  'tight',
  'tighter',
  'wide',
  'wider',
  'widest',
] as const
export type TextTracking = (typeof textTrackingNames)[number]

export const textWeightNames = [
  'black',
  'bold',
  'extrabold',
  'extralight',
  'light',
  'medium',
  'normal',
  'semibold',
  'thin',
] as const
export type TextWeight = (typeof textWeightNames)[number]

export interface TextContractProps {
  align?: TextAlign
  family?: TextFamily
  foreground?: TextForeground
  leading?: TextLeading
  size?: TextSizeName
  tracking?: TextTracking
  truncate?: boolean
  weight?: TextWeight
}

import type { ButtonProps } from '@tc96/primitives/button'

export const buttonArgs = { children: 'Save' }

export const buttonVariantNames = [
  'default',
  'secondary',
  'outline',
  'destructive',
  'destructive-outline',
  'ghost',
  'link',
] as const satisfies ReadonlyArray<NonNullable<ButtonProps['variant']>>

export const buttonTextSizes = [
  'sm',
  'default',
  'lg',
  'xl',
] as const satisfies ReadonlyArray<NonNullable<ButtonProps['size']>>

export const buttonIconSizes = [
  'icon-sm',
  'icon',
  'icon-lg',
  'icon-xl',
] as const satisfies ReadonlyArray<NonNullable<ButtonProps['size']>>

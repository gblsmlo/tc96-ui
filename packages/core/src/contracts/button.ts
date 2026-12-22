export const buttonVariantNames = [
  'default',
  'destructive',
  'destructive-outline',
  'ghost',
  'link',
  'outline',
  'secondary',
] as const
export type ButtonVariant = (typeof buttonVariantNames)[number]

export const buttonSizeNames = [
  'default',
  'icon',
  'icon-lg',
  'icon-sm',
  'icon-xl',
  'lg',
  'sm',
  'xl',
] as const
export type ButtonSize = (typeof buttonSizeNames)[number]

export interface ButtonContractProps {
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  loading?: boolean
}

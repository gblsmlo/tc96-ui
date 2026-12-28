export const badgeVariantNames = [
  'destructive',
  'outline',
  'primary',
  'secondary',
] as const
export type BadgeVariant = (typeof badgeVariantNames)[number]

export const badgeSizeNames = ['default', 'large'] as const
export type BadgeSize = (typeof badgeSizeNames)[number]

export interface BadgeContractProps {
  size?: BadgeSize
  variant?: BadgeVariant
}

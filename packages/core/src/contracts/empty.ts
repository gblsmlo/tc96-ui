export const emptyMediaVariantNames = ['default', 'icon'] as const
export type EmptyMediaVariant = (typeof emptyMediaVariantNames)[number]

export const emptyPartNames = [
  'Empty',
  'EmptyHeader',
  'EmptyMedia',
  'EmptyTitle',
  'EmptyDescription',
  'EmptyContent',
] as const
export type EmptyPartName = (typeof emptyPartNames)[number]

export interface EmptyMediaContractProps {
  variant?: EmptyMediaVariant
}

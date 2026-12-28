export const recordGroupVariantNames = ['card', 'inset', 'plain'] as const
export type RecordGroupContractVariant =
  (typeof recordGroupVariantNames)[number]

export const recordGroupPartNames = ['RecordGroup', 'RecordGroupRow'] as const
export type RecordGroupPartName = (typeof recordGroupPartNames)[number]

export interface RecordGroupContractProps {
  collapsible?: boolean
  defaultOpen?: boolean
  empty?: boolean
  loading?: boolean
  loadingLabel?: string
  onOpenChange?: (open: boolean) => void
  open?: boolean
  variant?: RecordGroupContractVariant
}

export interface RecordGroupRowContractProps {
  align?: 'between' | 'start'
}

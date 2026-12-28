export const alertVariantNames = [
  'default',
  'error',
  'info',
  'success',
  'warning',
] as const
export type AlertVariant = (typeof alertVariantNames)[number]

export const alertPartNames = [
  'Alert',
  'AlertTitle',
  'AlertDescription',
  'AlertAction',
] as const
export type AlertPartName = (typeof alertPartNames)[number]

export interface AlertContractProps {
  variant?: AlertVariant
}

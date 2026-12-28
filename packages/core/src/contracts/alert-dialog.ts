export const alertDialogPartNames = [
  'AlertDialog',
  'AlertDialogTrigger',
  'AlertDialogPopup',
  'AlertDialogHeader',
  'AlertDialogTitle',
  'AlertDialogDescription',
  'AlertDialogFooter',
  'AlertDialogClose',
] as const
export type AlertDialogPartName = (typeof alertDialogPartNames)[number]

export interface AlertDialogContractProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

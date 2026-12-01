export const alertDialogFooterVariants = ['default', 'bare'] as const

export type AlertDialogFooterVariant =
  (typeof alertDialogFooterVariants)[number]

export interface AlertDialogControls {
  bottomStickOnMobile: boolean
  cancel: boolean
  cancelLabel: string
  confirmLabel: string
  description: string
  footerVariant: AlertDialogFooterVariant
  title: string
  trigger: string
}

export const alertDialogControlArgs: AlertDialogControls = {
  bottomStickOnMobile: true,
  cancel: true,
  cancelLabel: 'Cancel',
  confirmLabel: 'Confirm',
  description: 'Describe what happens when the action is confirmed.',
  footerVariant: 'default',
  title: 'Confirm this action?',
  trigger: 'Open alert dialog',
}

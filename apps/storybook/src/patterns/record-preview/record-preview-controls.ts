export interface RecordPreviewControls {
  body: boolean
  closeLabel: string
  description: string
  expand: boolean
  expandLabel: string
  footer: boolean
  longContent: boolean
  more: boolean
  moreLabel: string
  title: string
  trigger: string
}

export const recordPreviewControlArgs: RecordPreviewControls = {
  body: false,
  closeLabel: 'Close preview',
  description: 'Sprint 12',
  expand: true,
  expandLabel: 'Open as page',
  footer: false,
  longContent: false,
  more: true,
  moreLabel: 'More actions',
  title: 'Implement onboarding',
  trigger: 'Open preview',
}

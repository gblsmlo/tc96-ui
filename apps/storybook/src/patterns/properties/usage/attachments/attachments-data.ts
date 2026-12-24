import type { AttachmentType } from '@tc96/patterns'

export interface AttachmentItem {
  href: string
  id: string
  label: string
  action?: 'anchor' | 'download'
  type?: AttachmentType
}

export const sampleAttachments: readonly AttachmentItem[] = [
  { action: 'download', href: '#file-1', id: 'file-1', label: 'Arquivo 1.pdf' },
  { action: 'download', href: '#file-2', id: 'file-2', label: 'Arquivo 2.pdf' },
]

export const sampleNewAttachment: AttachmentItem = {
  action: 'download',
  href: '#file-3',
  id: 'file-3',
  label: 'Arquivo 3.pdf',
}

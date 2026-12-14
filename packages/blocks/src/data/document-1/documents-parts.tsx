'use client'

import {
  ArrowSquareOutIcon,
  BrowserIcon,
  DownloadSimpleIcon,
  FileTextIcon,
  ImageSquareIcon,
  NotepadIcon,
  PencilSimpleIcon,
  PushPinIcon,
  PushPinSlashIcon,
  SquaresFourIcon,
  TrashIcon,
  UserCircleIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import {
  type CollectionIcon,
  defineCollectionParts,
} from '@tc96/patterns/collection/parts'
import { DocumentsCard } from './documents-card'
import {
  DocumentsAccessCell,
  DocumentsCreatedAtCell,
  DocumentsCreatedByCell,
  DocumentsNameCell,
  DocumentsSizeCell,
  DocumentsTypeCell,
} from './documents-cells'
import { DocumentsCreateMenu } from './documents-create-menu'
import { documentsDefinition } from './documents-definition'
import { DocumentsPinnedSlot } from './documents-pinned'
import type {
  DocumentsActionId,
  DocumentsPartsOptions,
  DocumentsView,
} from './types'

export const documentsIcons = {
  all: SquaresFourIcon,
  creator: UserCircleIcon,
  delete: TrashIcon,
  documents: FileTextIcon,
  download: DownloadSimpleIcon,
  links: BrowserIcon,
  media: ImageSquareIcon,
  notes: NotepadIcon,
  open: ArrowSquareOutIcon,
  pin: PushPinIcon,
  rename: PencilSimpleIcon,
  share: UsersIcon,
  type: FileTextIcon,
  unpin: PushPinSlashIcon,
} as const satisfies Record<
  DocumentsActionId | DocumentsView | 'all' | 'creator' | 'type',
  CollectionIcon
>

export const documentsParts = defineCollectionParts<
  typeof documentsDefinition,
  DocumentsPartsOptions
>(documentsDefinition, {
  cells: {
    name: DocumentsNameCell,
    type: DocumentsTypeCell,
    size: DocumentsSizeCell,
    access: DocumentsAccessCell,
    createdBy: DocumentsCreatedByCell,
    createdAt: DocumentsCreatedAtCell,
  },
  records: { gallery: DocumentsCard },
  slots: {
    beforeRecords: DocumentsPinnedSlot,
    toolbarEnd: DocumentsCreateMenu,
  },
  icons: documentsIcons,
  options: { typeVariant: 'plain' },
})

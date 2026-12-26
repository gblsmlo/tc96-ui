'use client'

import {
  CalendarDotsIcon,
  GavelIcon,
  ListChecksIcon,
  PulseIcon,
  TrayIcon,
} from '@phosphor-icons/react'
import {
  type CollectionIcon,
  defineCollectionParts,
} from '@tc96/patterns/collection/parts'
import {
  InboxAreaCell,
  InboxDueCell,
  InboxEntryCell,
  InboxOriginCell,
  InboxReadCell,
  InboxReasonCell,
  InboxReceivedCell,
} from './inbox-cells'
import { inbox1Definition } from './inbox-1-definition'
import { inboxDueToneClasses } from './inbox-options'
import type { InboxCategory, InboxPartsOptions } from './types'

export const inboxCategoryIcons = {
  all: TrayIcon,
  court: GavelIcon,
  deadlines: CalendarDotsIcon,
  monitoring: PulseIcon,
  tasks: ListChecksIcon,
} as const satisfies Record<InboxCategory | 'all', CollectionIcon>

export const inbox1Parts = defineCollectionParts<
  typeof inbox1Definition,
  InboxPartsOptions
>(inbox1Definition, {
  cells: {
    read: InboxReadCell,
    entry: InboxEntryCell,
    area: InboxAreaCell,
    origin: InboxOriginCell,
    reason: InboxReasonCell,
    due: InboxDueCell,
    received: InboxReceivedCell,
  },
  options: {
    categoryIcons: inboxCategoryIcons,
    dueToneClasses: inboxDueToneClasses,
  },
})

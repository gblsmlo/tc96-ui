'use client'

import {
  CalendarDotsIcon,
  GavelIcon,
  ListChecksIcon,
  PulseIcon,
  TrayIcon,
} from '@phosphor-icons/react'
import {
  type CollectionViewIcon,
  defineCollectionParts,
} from '@tc96/ui/patterns/collection-view/parts'
import {
  InboxAreaCell,
  InboxDueCell,
  InboxEntryCell,
  InboxOriginCell,
  InboxReadCell,
  InboxReasonCell,
  InboxReceivedCell,
} from './inbox-cells'
import { inboxDueToneClasses } from './inbox-options'
import { inboxView } from './inbox-view'
import type { InboxCategory, InboxPartsOptions } from './types'

export const inboxCategoryIcons = {
  all: TrayIcon,
  court: GavelIcon,
  deadlines: CalendarDotsIcon,
  monitoring: PulseIcon,
  tasks: ListChecksIcon,
} as const satisfies Record<InboxCategory | 'all', CollectionViewIcon>

export const inboxParts = defineCollectionParts<
  typeof inboxView,
  InboxPartsOptions
>(inboxView, {
  cells: {
    read: InboxReadCell,
    entry: InboxEntryCell,
    area: InboxAreaCell,
    origin: InboxOriginCell,
    reason: InboxReasonCell,
    due: InboxDueCell,
    received: InboxReceivedCell,
  },
  icons: inboxCategoryIcons,
  options: { dueToneClasses: inboxDueToneClasses },
})

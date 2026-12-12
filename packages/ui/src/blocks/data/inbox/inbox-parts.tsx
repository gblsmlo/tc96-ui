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
} from '@tc96/ui/patterns/collection/parts'
import {
  InboxAreaCell,
  InboxDueCell,
  InboxEntryCell,
  InboxOriginCell,
  InboxReadCell,
  InboxReasonCell,
  InboxReceivedCell,
} from './inbox-cells'
import { inboxDefinition } from './inbox-definition'
import { inboxDueToneClasses } from './inbox-options'
import type { InboxCategory, InboxPartsOptions } from './types'

export const inboxCategoryIcons = {
  all: TrayIcon,
  court: GavelIcon,
  deadlines: CalendarDotsIcon,
  monitoring: PulseIcon,
  tasks: ListChecksIcon,
} as const satisfies Record<InboxCategory | 'all', CollectionIcon>

export const inboxParts = defineCollectionParts<
  typeof inboxDefinition,
  InboxPartsOptions
>(inboxDefinition, {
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

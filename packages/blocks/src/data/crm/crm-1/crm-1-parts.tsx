'use client'

import {
  ArchiveIcon,
  BoxArrowUpIcon,
  CircleIcon,
  HandshakeIcon,
  TagIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  Crm1DocumentCell,
  Crm1EmailCell,
  Crm1KanbanCard,
  Crm1KindCell,
  Crm1NameCell,
  Crm1PhoneCell,
  Crm1StageCell,
  Crm1TagsCell,
} from './crm-1-cells'
import { crm1Definition } from './crm-1-definition'
import type { Crm1PartsOptions } from './types'

export const crm1Parts = defineCollectionParts<
  typeof crm1Definition,
  Crm1PartsOptions
>(crm1Definition, {
  cells: {
    name: Crm1NameCell,
    kind: Crm1KindCell,
    stage: Crm1StageCell,
    email: Crm1EmailCell,
    phone: Crm1PhoneCell,
    document: Crm1DocumentCell,
    tags: Crm1TagsCell,
  },
  icons: {
    archive: ArchiveIcon,
    archived: ArchiveIcon,
    email: propertyIcons.email,
    lead: HandshakeIcon,
    phone: propertyIcons.phone,
    stage: CircleIcon,
    tags: TagIcon,
    unarchive: BoxArrowUpIcon,
  },
  options: { owners: [], stages: [] },
  records: { kanban: Crm1KanbanCard },
})

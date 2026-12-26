'use client'

import {
  AddressBookIcon,
  ArchiveIcon,
  ArrowRightIcon,
  ArrowsLeftRightIcon,
  CircleIcon,
  MegaphoneIcon,
  TagIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  CrmLeadsBoardNotice,
  CrmLeadsColumnHeader,
  CrmLeadsContactCell,
  CrmLeadsDeadlineCell,
  CrmLeadsKanbanCard,
  CrmLeadsKindCell,
  CrmLeadsListRow,
  CrmLeadsNextActionCell,
  CrmLeadsOriginCell,
  CrmLeadsOwnerCell,
  CrmLeadsStageCell,
  CrmLeadsTitleCell,
  CrmLeadsValueCell,
} from './crm-2-cells'
import { crm2Definition } from './crm-2-definition'
import type { CrmLeadsPartsOptions } from './types'

export const crm2Parts = defineCollectionParts<
  typeof crm2Definition,
  CrmLeadsPartsOptions
>(crm2Definition, {
  cells: {
    title: CrmLeadsTitleCell,
    kind: CrmLeadsKindCell,
    contact: CrmLeadsContactCell,
    stage: CrmLeadsStageCell,
    origin: CrmLeadsOriginCell,
    owner: CrmLeadsOwnerCell,
    value: CrmLeadsValueCell,
    nextAction: CrmLeadsNextActionCell,
    nextActionAt: CrmLeadsDeadlineCell,
  },
  icons: {
    archive: ArchiveIcon,
    archived: ArchiveIcon,
    contact: AddressBookIcon,
    date: propertyIcons.date,
    kind: propertyIcons.type,
    move: ArrowsLeftRightIcon,
    nextAction: ArrowRightIcon,
    origin: MegaphoneIcon,
    owner: UserIcon,
    stage: CircleIcon,
    tags: TagIcon,
    value: propertyIcons.amount,
  },
  options: { boardHasMore: false, currency: 'BRL', owners: [], stages: [] },
  records: { kanban: CrmLeadsKanbanCard, list: CrmLeadsListRow },
  slots: {
    beforeRecords: CrmLeadsBoardNotice,
    kanbanGroup: CrmLeadsColumnHeader,
  },
})

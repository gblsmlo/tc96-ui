'use client'

import {
  AddressBookIcon,
  ArchiveIcon,
  ArrowRightIcon,
  ArrowsLeftRightIcon,
  BuildingsIcon,
  CircleIcon,
  MegaphoneIcon,
  TagIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { CollectionListRow } from '@tc96/patterns/collection/composition/collection-record/collection-list-row'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  CrmLeadsBoardNotice,
  CrmLeadsCloseDateCell,
  CrmLeadsColumnHeader,
  CrmLeadsCompanyCell,
  CrmLeadsContactCell,
  CrmLeadsDeadlineCell,
  CrmLeadsKanbanCard,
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
    company: CrmLeadsCompanyCell,
    contact: CrmLeadsContactCell,
    stage: CrmLeadsStageCell,
    origin: CrmLeadsOriginCell,
    owner: CrmLeadsOwnerCell,
    value: CrmLeadsValueCell,
    nextAction: CrmLeadsNextActionCell,
    nextActionAt: CrmLeadsDeadlineCell,
    closeDate: CrmLeadsCloseDateCell,
  },
  icons: {
    archive: ArchiveIcon,
    archived: ArchiveIcon,
    contact: AddressBookIcon,
    date: propertyIcons.date,
    closeDate: propertyIcons.due,
    company: BuildingsIcon,
    move: ArrowsLeftRightIcon,
    nextAction: ArrowRightIcon,
    origin: MegaphoneIcon,
    owner: UserIcon,
    stage: CircleIcon,
    tags: TagIcon,
    value: propertyIcons.amount,
  },
  options: { boardHasMore: false, currency: 'BRL', owners: [], stages: [] },
  records: { kanban: CrmLeadsKanbanCard, list: CollectionListRow },
  slots: {
    beforeRecords: CrmLeadsBoardNotice,
    kanbanGroup: CrmLeadsColumnHeader,
  },
})

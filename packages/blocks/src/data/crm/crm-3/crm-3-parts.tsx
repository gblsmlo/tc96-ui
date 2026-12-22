'use client'

import {
  ArchiveIcon,
  ArrowsLeftRightIcon,
  CircleIcon,
  MegaphoneIcon,
  TagIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  CrmLeadsBoardNotice,
  CrmLeadsColumnHeader,
  CrmLeadsContactCell,
  CrmLeadsDeadlineCell,
  CrmLeadsKanbanCard,
  CrmLeadsNextActionCell,
  CrmLeadsOriginCell,
  CrmLeadsOwnerCell,
  CrmLeadsStageCell,
  CrmLeadsTagsCell,
  CrmLeadsTitleCell,
  CrmLeadsValueCell,
} from './crm-3-cells'
import { crm3Definition } from './crm-3-definition'
import type { CrmLeadsPartsOptions } from './types'

export const crm3Parts = defineCollectionParts<
  typeof crm3Definition,
  CrmLeadsPartsOptions
>(crm3Definition, {
  cells: {
    title: CrmLeadsTitleCell,
    contact: CrmLeadsContactCell,
    stage: CrmLeadsStageCell,
    origin: CrmLeadsOriginCell,
    owner: CrmLeadsOwnerCell,
    value: CrmLeadsValueCell,
    nextAction: CrmLeadsNextActionCell,
    nextActionAt: CrmLeadsDeadlineCell,
    tags: CrmLeadsTagsCell,
  },
  icons: {
    archive: ArchiveIcon,
    archived: ArchiveIcon,
    move: ArrowsLeftRightIcon,
    origin: MegaphoneIcon,
    owner: UserIcon,
    stage: CircleIcon,
    tags: TagIcon,
  },
  options: { boardHasMore: false, currency: 'BRL', stages: [] },
  records: { kanban: CrmLeadsKanbanCard },
  slots: {
    beforeRecords: CrmLeadsBoardNotice,
    kanbanGroup: CrmLeadsColumnHeader,
  },
})

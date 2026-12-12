'use client'

import {
  ArchiveIcon,
  ArrowsLeftRightIcon,
  BoxArrowUpIcon,
  CircleIcon,
  HandshakeIcon,
  MegaphoneIcon,
  ShapesIcon,
  TagIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/ui/patterns/collection/parts'
import {
  CrmCompaniesListRow,
  CrmContactsDocumentCell,
  CrmContactsEmailCell,
  CrmContactsNameCell,
  CrmContactsPhoneCell,
  CrmContactsSearch,
  CrmContactsSectorCell,
  CrmContactsTagsCell,
  CrmPeopleListRow,
} from './crm-contacts-cells'
import {
  crmCompaniesDefinition,
  crmPeopleDefinition,
} from './crm-contacts-definition'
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
} from './crm-leads-cells'
import { crmLeadsDefinition } from './crm-leads-definition'
import type { CrmContactsPartsOptions, CrmLeadsPartsOptions } from './types'

const contactIcons = {
  archive: ArchiveIcon,
  archived: ArchiveIcon,
  lead: HandshakeIcon,
  tags: TagIcon,
  unarchive: BoxArrowUpIcon,
} as const

export const crmPeopleParts = defineCollectionParts<
  typeof crmPeopleDefinition,
  CrmContactsPartsOptions
>(crmPeopleDefinition, {
  cells: {
    name: CrmContactsNameCell,
    email: CrmContactsEmailCell,
    phone: CrmContactsPhoneCell,
    document: CrmContactsDocumentCell,
    tags: CrmContactsTagsCell,
  },
  icons: contactIcons,
  options: {},
  records: { list: CrmPeopleListRow },
  slots: { toolbarStart: CrmContactsSearch },
})

export const crmCompaniesParts = defineCollectionParts<
  typeof crmCompaniesDefinition,
  CrmContactsPartsOptions
>(crmCompaniesDefinition, {
  cells: {
    name: CrmContactsNameCell,
    phone: CrmContactsPhoneCell,
    document: CrmContactsDocumentCell,
    sector: CrmContactsSectorCell,
    tags: CrmContactsTagsCell,
  },
  icons: { ...contactIcons, sector: ShapesIcon },
  options: {},
  records: { list: CrmCompaniesListRow },
  slots: { toolbarStart: CrmContactsSearch },
})

export const crmLeadsParts = defineCollectionParts<
  typeof crmLeadsDefinition,
  CrmLeadsPartsOptions
>(crmLeadsDefinition, {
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

export const crmParts = {
  companies: crmCompaniesParts,
  leads: crmLeadsParts,
  people: crmPeopleParts,
} as const

'use client'

import {
  ArchiveIcon,
  BoxArrowUpIcon,
  BriefcaseIcon,
  BuildingsIcon,
  HandshakeIcon,
  TagIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  Crm1CompanyCell,
  Crm1DocumentCell,
  Crm1EmailCell,
  Crm1JobTitleCell,
  Crm1LinkedinCell,
  Crm1NameCell,
  Crm1PhoneCell,
} from './crm-1-cells'
import { crm1Definition } from './crm-1-definition'

export const crm1Parts = defineCollectionParts(crm1Definition, {
  cells: {
    name: Crm1NameCell,
    email: Crm1EmailCell,
    company: Crm1CompanyCell,
    phone: Crm1PhoneCell,
    jobTitle: Crm1JobTitleCell,
    linkedin: Crm1LinkedinCell,
    document: Crm1DocumentCell,
  },
  icons: {
    archive: ArchiveIcon,
    archived: ArchiveIcon,
    company: BuildingsIcon,
    email: propertyIcons.email,
    jobTitle: BriefcaseIcon,
    lead: HandshakeIcon,
    link: propertyIcons.link,
    phone: propertyIcons.phone,
    tags: TagIcon,
    unarchive: BoxArrowUpIcon,
  },
})

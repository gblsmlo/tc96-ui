'use client'

import {
  ArchiveIcon,
  BoxArrowUpIcon,
  FactoryIcon,
  TagIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  Crm4AddressCell,
  Crm4DocumentCell,
  Crm4LinkedinCell,
  Crm4NameCell,
  Crm4OwnerCell,
  Crm4PhoneCell,
  Crm4SectorCell,
  Crm4WebsiteCell,
} from './crm-4-cells'
import { crm4Definition } from './crm-4-definition'

export const crm4Parts = defineCollectionParts(crm4Definition, {
  cells: {
    name: Crm4NameCell,
    website: Crm4WebsiteCell,
    owner: Crm4OwnerCell,
    sector: Crm4SectorCell,
    phone: Crm4PhoneCell,
    linkedin: Crm4LinkedinCell,
    address: Crm4AddressCell,
    document: Crm4DocumentCell,
  },
  icons: {
    address: propertyIcons.location,
    archive: ArchiveIcon,
    archived: ArchiveIcon,
    link: propertyIcons.link,
    owner: UserIcon,
    phone: propertyIcons.phone,
    sector: FactoryIcon,
    tags: TagIcon,
    unarchive: BoxArrowUpIcon,
  },
})

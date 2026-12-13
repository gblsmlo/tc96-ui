import {
  AddressBookIcon,
  BankIcon,
  BellIcon,
  BookOpenIcon,
  BriefcaseIcon,
  BuildingsIcon,
  FileTextIcon,
  FlagIcon,
  HashIcon,
  MapPinIcon,
  ScalesIcon,
  StackIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import type {
  LegalRecordDialogDefinition,
  LegalRecordDialogRow,
  LegalRecordDialogSection,
} from './definition'

const number: LegalRecordDialogRow = {
  control: 'text',
  icon: HashIcon,
  id: 'number',
  mask: 'number',
}

const contract: LegalRecordDialogRow = {
  catalog: 'contracts',
  control: 'select',
  icon: FileTextIcon,
  id: 'contract',
}

const owner: LegalRecordDialogRow = {
  catalog: 'owners',
  control: 'person',
  icon: UserIcon,
  id: 'owner',
  required: true,
}

const lawsuitRows: readonly LegalRecordDialogRow[] = [
  {
    catalog: 'actions',
    control: 'select',
    icon: ScalesIcon,
    id: 'action',
  },
  {
    catalog: 'subjects',
    control: 'select',
    icon: BookOpenIcon,
    id: 'subject',
  },
  {
    catalog: 'venues',
    control: 'creatable',
    icon: MapPinIcon,
    id: 'venue',
  },
  {
    catalog: 'divisions',
    control: 'creatable',
    icon: BuildingsIcon,
    id: 'division',
  },
  {
    catalog: 'instances',
    control: 'select',
    icon: StackIcon,
    id: 'instance',
  },
]

const office: LegalRecordDialogSection = {
  icon: BriefcaseIcon,
  id: 'office',
  rows: [
    owner,
    {
      catalog: 'phases',
      control: 'select',
      icon: FlagIcon,
      id: 'phase',
      required: true,
    },
    contract,
    {
      control: 'toggle',
      icon: BellIcon,
      id: 'monitor',
      needsValidNumber: true,
    },
  ],
}

export const legalMatterRecordDialog: LegalRecordDialogDefinition = {
  lawsuit: {
    sections: [
      {
        icon: BankIcon,
        id: 'lawsuit',
        rows: [number, ...lawsuitRows],
      },
      {
        icon: UsersIcon,
        id: 'party',
        rows: [
          {
            catalog: 'clients',
            control: 'person',
            icon: AddressBookIcon,
            id: 'client',
          },
          {
            catalog: 'poles',
            control: 'select',
            icon: ScalesIcon,
            id: 'pole',
            visibleWith: 'client',
          },
        ],
      },
      office,
    ],
  },
  matter: {
    sections: [
      {
        icon: BriefcaseIcon,
        id: 'matter',
        rows: [
          contract,
          owner,
          {
            catalog: 'matterPhases',
            control: 'select',
            icon: FlagIcon,
            id: 'phase',
            required: true,
          },
        ],
      },
    ],
  },
  number: {
    sections: [
      {
        icon: BankIcon,
        id: 'lawsuit',
        rows: [
          number,
          { control: 'text', icon: BankIcon, id: 'tribunal' },
          ...lawsuitRows,
        ],
      },
      { custom: 'parties', icon: UsersIcon, id: 'party', rows: [] },
      office,
    ],
    sources: true,
  },
}

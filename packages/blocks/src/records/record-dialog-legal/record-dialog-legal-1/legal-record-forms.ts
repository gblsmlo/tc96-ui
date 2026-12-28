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
  RecordDialogLegal1Definition,
  RecordDialogLegal1Row,
  RecordDialogLegal1Section,
} from './legal-record-definition'

const number: RecordDialogLegal1Row = {
  control: 'text',
  icon: HashIcon,
  id: 'number',
  mask: 'number',
  summary: true,
}

const contract: RecordDialogLegal1Row = {
  catalog: 'contracts',
  control: 'select',
  icon: FileTextIcon,
  id: 'contract',
  summary: true,
}

const owner: RecordDialogLegal1Row = {
  catalog: 'owners',
  control: 'person',
  icon: UserIcon,
  id: 'owner',
  required: true,
  summary: true,
}

const lawsuitRows: readonly RecordDialogLegal1Row[] = [
  {
    catalog: 'actions',
    control: 'select',
    icon: ScalesIcon,
    id: 'action',
    summary: true,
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
    summary: true,
  },
  {
    catalog: 'instances',
    control: 'select',
    icon: StackIcon,
    id: 'instance',
  },
]

const office: RecordDialogLegal1Section = {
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
      summary: true,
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

export const legalMatterRecordDialog: RecordDialogLegal1Definition = {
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
            summary: true,
          },
          {
            catalog: 'poles',
            control: 'select',
            icon: ScalesIcon,
            id: 'pole',
            summary: true,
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
            summary: true,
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
          {
            control: 'text',
            icon: BankIcon,
            id: 'tribunal',
            summary: true,
          },
          ...lawsuitRows,
        ],
      },
      { custom: 'parties', icon: UsersIcon, id: 'party', rows: [] },
      office,
    ],
    sources: true,
  },
}

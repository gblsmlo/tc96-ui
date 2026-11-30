import type {
  LegalRecordDialogLookup,
  LegalRecordDialogOabLawyer,
  LegalRecordDialogOabResult,
  LegalRecordDialogOption,
  LegalRecordDialogPerson,
  LegalRecordDialogValues,
} from '@tc96/ui/blocks/application/record-dialog/legal'

export const legalRecordDialogValidNumber = '1002345-39.2025.8.26.0100'

export const legalRecordDialogHeldNumber = '1000890-67.2024.5.02.0011'

export const legalRecordDialogClients: readonly LegalRecordDialogPerson[] = [
  { fallback: 'AL', label: 'Ada Lovelace', value: 'ada' },
  { fallback: 'GH', label: 'Grace Hopper', value: 'grace' },
  { fallback: 'KJ', label: 'Katherine Johnson', value: 'katherine' },
]

export const legalRecordDialogOwners: readonly LegalRecordDialogPerson[] = [
  { fallback: 'AA', label: 'Admin Acme', value: 'admin' },
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
  { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
]

export const legalRecordDialogPhases: readonly LegalRecordDialogOption[] = [
  { id: 'initial', label: 'Despacho inicial' },
  { id: 'discovery', label: 'Instrução' },
  { id: 'judgment', label: 'Sentença' },
  { id: 'appeal', label: 'Recurso' },
]

export const legalRecordDialogMatterPhases: readonly LegalRecordDialogOption[] =
  [
    { id: 'intake', label: 'Triagem' },
    { id: 'analysis', label: 'Análise' },
    { id: 'negotiation', label: 'Negociação' },
  ]

export const legalRecordDialogActions: readonly LegalRecordDialogOption[] = [
  { id: 'indemnity', label: 'Ação de indenização' },
  { id: 'collection', label: 'Ação de cobrança' },
  { id: 'labor', label: 'Reclamação trabalhista' },
]

export const legalRecordDialogSubjects: readonly LegalRecordDialogOption[] = [
  { id: 'moral-damages', label: 'Danos morais' },
  { id: 'material-damages', label: 'Danos materiais' },
  { id: 'overtime', label: 'Horas extras' },
]

export const legalRecordDialogVenues: readonly string[] = [
  'Foro Central Cível',
  'Foro Regional de Pinheiros',
]

export const legalRecordDialogDivisions: readonly string[] = [
  '1ª Vara Cível',
  '2ª Vara Cível',
]

export const legalRecordDialogContracts: readonly LegalRecordDialogOption[] = [
  { id: 'fee-2025-014', label: 'Contrato de honorários 2025/014' },
  { id: 'success-2025-021', label: 'Contrato de êxito 2025/021' },
]

export const legalRecordDialogLookupSearching: LegalRecordDialogLookup = {
  sources: [
    { id: 'djen', state: 'searching' },
    { id: 'datajud', state: 'searching' },
    { id: 'tribunal', state: 'searching' },
  ],
}

export const legalRecordDialogLookup: LegalRecordDialogLookup = {
  parties: [
    {
      id: 'party-1',
      isNew: false,
      lawyers: [{ name: 'Marina Prado', number: '123456', uf: 'SP' }],
      name: 'Ada Lovelace',
      pole: 'plaintiff',
      role: 'client',
    },
    {
      id: 'party-2',
      isNew: true,
      lawyers: [{ name: 'Rafael Dias', number: '654321', uf: 'SP' }],
      name: 'Banco Exemplo S.A.',
      pole: 'defendant',
      role: 'opposing',
    },
  ],
  sources: [
    { id: 'djen', state: 'done' },
    { id: 'datajud', state: 'done' },
    { id: 'tribunal', state: 'failed' },
  ],
  values: {
    action: 'indemnity',
    instance: 'first',
    number: legalRecordDialogValidNumber,
    subject: 'moral-damages',
    title: 'Lovelace x Banco Exemplo',
    tribunal: 'TJSP',
    venue: 'Foro Central Cível',
  },
}

const avatarOne =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23dbe4f0'/%3E%3Ccircle cx='32' cy='25' r='11' fill='%238da2c0'/%3E%3Cpath d='M10 64c3-16 14-22 22-22s19 6 22 22z' fill='%238da2c0'/%3E%3C/svg%3E"

const avatarTwo =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23efe3d8'/%3E%3Ccircle cx='32' cy='25' r='11' fill='%23c0a08d'/%3E%3Cpath d='M10 64c3-16 14-22 22-22s19 6 22 22z' fill='%23c0a08d'/%3E%3C/svg%3E"

export const legalRecordDialogLawyers: readonly LegalRecordDialogOabLawyer[] = [
  {
    avatarUrl: avatarOne,
    id: 'ana',
    name: 'Ana Souza',
    oabNumber: '123456',
    uf: 'SP',
  },
  {
    avatarUrl: avatarTwo,
    id: 'bruno',
    name: 'Bruno Lima',
    oabNumber: '234567',
    uf: 'RJ',
  },
  { id: 'carla', name: 'Carla Menezes', oabNumber: '345678', uf: 'MG' },
]

export const legalRecordDialogOabReady: LegalRecordDialogOabResult = {
  items: [
    {
      class: 'Procedimento Comum Cível',
      court: 'TJSP',
      lastPublication: '2025-11-24',
      number: '1002345-39.2025.8.26.0100',
      organ: '3ª Vara Cível',
      publications: 12,
      state: null,
    },
    {
      class: 'Reclamação Trabalhista',
      court: 'TRT-2',
      lastPublication: '2025-11-20',
      number: '1000890-67.2024.5.02.0011',
      organ: '11ª Vara do Trabalho',
      publications: 5,
      state: 'workspace',
    },
    {
      class: 'Cobrança de Seguro',
      court: 'TJRJ',
      lastPublication: '2025-10-30',
      number: '0801234-05.2025.8.19.0001',
      organ: '1ª Vara Cível',
      publications: 3,
      state: 'failed',
    },
    {
      class: 'Execução de Título',
      court: 'TJSP',
      lastPublication: '2025-09-12',
      number: '2003456-47.2025.8.26.0001',
      organ: '2ª Vara Cível',
      publications: 8,
      state: 'queued',
    },
    {
      class: 'Procedimento Comum Cível',
      court: 'TJSP',
      lastPublication: '2025-08-02',
      number: '1004567-80.2025.8.26.0002',
      organ: '4ª Vara Cível',
      publications: 2,
      state: null,
    },
  ],
  oab: '123456/SP',
  partial: true,
  searchedAt: '2025-11-30T12:00:00Z',
  status: 'ready',
}

export const legalRecordDialogOabLoading: LegalRecordDialogOabResult = {
  items: [],
  oab: '123456/SP',
  searchedAt: '2025-11-30T12:00:00Z',
  status: 'loading',
}

export const legalRecordDialogOabEmpty: LegalRecordDialogOabResult = {
  items: [],
  oab: '123456/SP',
  searchedAt: '2025-11-30T12:00:00Z',
  status: 'ready',
}

export const legalRecordDialogOabError: LegalRecordDialogOabResult = {
  items: [],
  oab: '123456/SP',
  searchedAt: '2025-11-30T12:00:00Z',
  status: 'error',
}

export const legalRecordDialogEditValues: Partial<LegalRecordDialogValues> = {
  action: 'indemnity',
  client: 'ada',
  contract: 'fee-2025-014',
  description: 'Indenização por negativação indevida.',
  instance: 'first',
  monitor: true,
  number: legalRecordDialogValidNumber,
  owner: 'ana',
  phase: 'discovery',
  pole: 'plaintiff',
  subject: 'moral-damages',
  title: 'Lovelace x Banco Exemplo',
  venue: 'Foro Central Cível',
}

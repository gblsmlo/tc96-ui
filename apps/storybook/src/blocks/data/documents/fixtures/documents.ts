import { GlobeIcon, LockSimpleIcon, UsersIcon } from '@phosphor-icons/react'
import { documents1Texts } from '@tc96/locales/pt-BR/blocks/data/documents'
import type { PropertyOption } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const documentTypes = [
  'note',
  'document',
  'link',
  'image',
  'video',
  'audio',
] as const

export type DocumentType = (typeof documentTypes)[number]

export interface DocumentRecord {
  access: 'private' | 'public' | 'shared'
  canDelete?: boolean
  canEdit?: boolean
  createdAt: string
  createdById: string
  excerpt?: string
  file: boolean
  id: string
  linkedTo: string | null
  name: string
  pinned: boolean
  previewUrl?: string
  site?: string
  size?: string
  type: DocumentType
}

const accessTexts = documents1Texts.texts.access

export const documentAccessOptions: readonly PropertyOption[] = [
  {
    icon: LockSimpleIcon,
    label: accessTexts.private,
    tone: 'neutral',
    value: 'private',
  },
  {
    icon: UsersIcon,
    label: accessTexts.shared,
    tone: 'neutral',
    value: 'shared',
  },
  {
    icon: GlobeIcon,
    label: accessTexts.public,
    tone: 'neutral',
    value: 'public',
  },
]

export const documentPeople = [
  { id: 'beatriz', label: 'Beatriz Nogueira' },
  { id: 'rafael', label: 'Rafael Antunes' },
  { id: 'camila', label: 'Camila Duarte' },
  { id: 'thiago', label: 'Thiago Freitas' },
].map((person) => ({ ...person, imageUrl: avatarUrl(person.label) }))

export const documentPinnedGroups = [
  { id: 'true', label: documents1Texts.texts.pinnedGroups.pinned },
  { id: 'false', label: documents1Texts.texts.pinnedGroups.recent },
]

const documentViewTypes: Record<string, readonly DocumentType[]> = {
  documents: ['document'],
  links: ['link'],
  media: ['image', 'video', 'audio'],
  notes: ['note'],
}

export const documentRules = {
  fields: { creator: 'createdById', newest: 'createdAt', oldest: 'createdAt' },
  groups: { pinned: ['true', 'false'] },
  inView: ({ type }: DocumentRecord, view: string) =>
    documentViewTypes[view]?.includes(type) ?? true,
}

export const documentCounts = {
  all: 12,
  documents: 5,
  links: 2,
  media: 3,
  notes: 2,
}

interface DocumentSavedView {
  id: string
  label: string
  settings: {
    sort?: { direction: 'asc' | 'desc'; id: 'name' }
    view: 'documents' | 'media'
  }
}

export const documentSavedViews: DocumentSavedView[] = [
  {
    id: 'contracts',
    label: 'Contratos do escritório',
    settings: { sort: { direction: 'asc', id: 'name' }, view: 'documents' },
  },
  { id: 'evidence', label: 'Provas em mídia', settings: { view: 'media' } },
]

const gradient = (from: string, to: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="160" height="90" fill="url(#g)"/></svg>`,
  )}`

export const documents: DocumentRecord[] = [
  {
    access: 'shared',
    createdAt: '2026-11-24T14:20:00.000Z',
    createdById: 'beatriz',
    excerpt: 'Pontos para a reunião com o cliente na quinta.',
    file: false,
    id: 'note-301',
    linkedTo: null,
    name: 'Pauta da reunião com a Moinho Santa Clara',
    pinned: true,
    type: 'note',
  },
  {
    access: 'public',
    createdAt: '2026-11-24T11:05:00.000Z',
    createdById: 'rafael',
    file: true,
    id: 'doc-201',
    linkedTo: 'Ação de cobrança contra fornecedor de farinha',
    name: 'Contrato de fornecimento assinado.pdf',
    pinned: true,
    size: '2,4 MB',
    type: 'document',
  },
  {
    access: 'private',
    createdAt: '2026-11-23T18:40:00.000Z',
    createdById: 'camila',
    excerpt: 'Modelo com as cláusulas de reajuste e rescisão.',
    file: false,
    id: 'doc-202',
    linkedTo: null,
    name: 'Minuta de aditivo contratual',
    pinned: false,
    type: 'document',
  },
  {
    access: 'public',
    createdAt: '2026-11-23T13:15:00.000Z',
    createdById: 'thiago',
    file: false,
    id: 'doc-203',
    linkedTo: null,
    name: 'Consulta processual do TJSP',
    pinned: false,
    site: 'esaj.tjsp.jus.br',
    type: 'link',
  },
  {
    access: 'shared',
    createdAt: '2026-11-22T16:30:00.000Z',
    createdById: 'beatriz',
    file: true,
    id: 'doc-204',
    linkedTo: 'Vistoria do imóvel da Rua Augusta',
    name: 'Foto da fachada do imóvel.jpg',
    previewUrl: gradient('#f9a8d4', '#be185d'),
    pinned: false,
    size: '3,1 MB',
    type: 'image',
  },
  {
    access: 'private',
    createdAt: '2026-11-21T19:10:00.000Z',
    createdById: 'rafael',
    file: true,
    id: 'doc-205',
    linkedTo: 'Reclamação trabalhista de ex-motorista',
    name: 'Procuração ad judicia.docx',
    pinned: false,
    size: '86 KB',
    type: 'document',
  },
  {
    access: 'private',
    createdAt: '2026-11-21T12:00:00.000Z',
    createdById: 'camila',
    excerpt: 'Lembrar de pedir as guias de recolhimento ao cliente.',
    file: false,
    id: 'note-302',
    linkedTo: 'Reclamação trabalhista de ex-motorista',
    name: 'Pendências da audiência',
    pinned: false,
    type: 'note',
  },
  {
    access: 'public',
    createdAt: '2026-11-20T15:45:00.000Z',
    createdById: 'thiago',
    file: true,
    id: 'doc-206',
    linkedTo: null,
    name: 'Treinamento do novo sistema.mp4',
    pinned: false,
    size: '148 MB',
    type: 'video',
  },
  {
    access: 'shared',
    createdAt: '2026-11-19T17:25:00.000Z',
    createdById: 'beatriz',
    file: false,
    id: 'doc-207',
    linkedTo: 'Revisão de contrato de locação comercial',
    name: 'Índice IGP-M acumulado',
    pinned: false,
    previewUrl: gradient('#fde68a', '#d97706'),
    site: 'portalibre.fgv.br',
    type: 'link',
  },
  {
    access: 'private',
    createdAt: '2026-11-18T10:20:00.000Z',
    createdById: 'rafael',
    file: true,
    id: 'doc-208',
    linkedTo: 'Ação de cobrança contra fornecedor de farinha',
    name: 'Gravação do depoimento.mp3',
    pinned: false,
    size: '24 MB',
    type: 'audio',
  },
  {
    access: 'public',
    createdAt: '2026-11-17T14:00:00.000Z',
    createdById: 'camila',
    excerpt: 'Passo a passo para protocolar petições no PJe.',
    file: false,
    id: 'doc-209',
    linkedTo: null,
    name: 'Manual de protocolo eletrônico',
    pinned: false,
    type: 'document',
  },
  {
    access: 'private',
    canDelete: false,
    canEdit: false,
    createdAt: '2026-11-16T09:30:00.000Z',
    createdById: 'thiago',
    file: true,
    id: 'doc-210',
    linkedTo: 'Inventário de Lúcia Meireles',
    name: 'Certidão de óbito.pdf',
    pinned: false,
    size: '412 KB',
    type: 'document',
  },
]

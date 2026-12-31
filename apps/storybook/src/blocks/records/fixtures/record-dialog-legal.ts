import type {
  RecordDialogLegal1OabLawyer,
  RecordDialogLegal1Option,
  RecordDialogLegal1Person,
} from '@tc96/blocks/records/record-dialog'
import { avatarUrl } from '../../../test-utils/avatar-url.ts'

export const recordDialogLegal1HeldNumber = '1000890-67.2024.5.02.0011'

export const recordDialogLegal1Clients: readonly RecordDialogLegal1Person[] = [
  { imageUrl: avatarUrl('Ada Lovelace'), label: 'Ada Lovelace', value: 'ada' },
  {
    imageUrl: avatarUrl('Grace Hopper'),
    label: 'Grace Hopper',
    value: 'grace',
  },
  {
    imageUrl: avatarUrl('Katherine Johnson'),
    label: 'Katherine Johnson',
    value: 'katherine',
  },
]

export const recordDialogLegal1Owners: readonly RecordDialogLegal1Person[] = [
  { imageUrl: avatarUrl('Admin Acme'), label: 'Admin Acme', value: 'admin' },
  { imageUrl: avatarUrl('Ana Souza'), label: 'Ana Souza', value: 'ana' },
  { imageUrl: avatarUrl('Bruno Lima'), label: 'Bruno Lima', value: 'bruno' },
]

export const recordDialogLegal1Phases: readonly RecordDialogLegal1Option[] = [
  { id: 'initial', label: 'Despacho inicial' },
  { id: 'discovery', label: 'Instrução' },
  { id: 'judgment', label: 'Sentença' },
  { id: 'appeal', label: 'Recurso' },
]

export const recordDialogLegal1MatterPhases: readonly RecordDialogLegal1Option[] =
  [
    { id: 'intake', label: 'Triagem' },
    { id: 'analysis', label: 'Análise' },
    { id: 'negotiation', label: 'Negociação' },
  ]

export const recordDialogLegal1Actions: readonly RecordDialogLegal1Option[] = [
  { id: 'indemnity', label: 'Ação de indenização' },
  { id: 'collection', label: 'Ação de cobrança' },
  { id: 'labor', label: 'Reclamação trabalhista' },
]

export const recordDialogLegal1Subjects: readonly RecordDialogLegal1Option[] = [
  { id: 'moral-damages', label: 'Danos morais' },
  { id: 'material-damages', label: 'Danos materiais' },
  { id: 'overtime', label: 'Horas extras' },
]

export const recordDialogLegal1Venues: readonly string[] = [
  'Foro Central Cível',
  'Foro Regional de Pinheiros',
]

export const recordDialogLegal1Divisions: readonly string[] = [
  '1ª Vara Cível',
  '2ª Vara Cível',
]

export const recordDialogLegal1Contracts: readonly RecordDialogLegal1Option[] =
  [
    { id: 'fee-2025-014', label: 'Contrato de honorários 2025/014' },
    { id: 'success-2025-021', label: 'Contrato de êxito 2025/021' },
  ]

const avatarOne =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23dbe4f0'/%3E%3Ccircle cx='32' cy='25' r='11' fill='%238da2c0'/%3E%3Cpath d='M10 64c3-16 14-22 22-22s19 6 22 22z' fill='%238da2c0'/%3E%3C/svg%3E"

const avatarTwo =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23efe3d8'/%3E%3Ccircle cx='32' cy='25' r='11' fill='%23c0a08d'/%3E%3Cpath d='M10 64c3-16 14-22 22-22s19 6 22 22z' fill='%23c0a08d'/%3E%3C/svg%3E"

export const recordDialogLegal1Lawyers: readonly RecordDialogLegal1OabLawyer[] =
  [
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

import { team2Texts } from '@tc96/locales/pt-BR/blocks/data/team'
import { collectionType, defineCollection } from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'

interface WorkloadWeek {
  capacity: number
  over: boolean
  planned: number
}

interface WorkloadRecord {
  id: string
  /** Whether the person has room this week. */
  level: 'balanced' | 'free' | 'over'
  /** Hours planned this week over the hours the person can work. */
  load: number
  name: string
  nextWeeks: readonly (WorkloadWeek & { label: string })[]
  role: string
  /** Hours beyond the capacity this week, or still free in it. */
  spare: number
  thisWeek: WorkloadWeek
  timeOff: string | null
  unestimated: number
}

const { anyValue, filters, options, ...labels } = team2Texts.labels

export const workloadCollection = defineCollection({
  key: 'team-workload',
  record: { type: collectionType<WorkloadRecord>(), key: 'id', label: 'name' },
  layouts: { datatable: true },
  columns: [
    { id: 'member', sort: 'member', size: 260, loading: 'avatar' },
    { id: 'load', sort: 'load', size: 220, loading: 'text' },
    { id: 'weeks', size: 280, hideable: true, loading: 'text' },
    { id: 'unestimated', size: 130, hideable: true, loading: 'text' },
  ],
  sorts: ['load', 'member'],
  filters: { level: { options: ['over', 'balanced', 'free'] } },
  actions: {
    moveWork: { on: 'row' },
    estimate: { on: 'row' },
    editCapacity: { on: 'row' },
  },
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20, sort: { id: 'load', direction: 'desc' } },
  labels: {
    ...labels,
    anyValue: { level: anyValue.load },
    filters: { level: filters.load },
    options: { level: options.load },
  },
  texts: team2Texts.texts,
})

export const workloadRules: CollectionRules<WorkloadRecord> = {
  definition: workloadCollection,
  fields: { member: 'name' },
}

export const workload: readonly WorkloadRecord[] = [
  {
    id: 'rafael',
    level: 'over',
    load: 1.44,
    name: 'Rafael Nunes',
    nextWeeks: [
      { capacity: 32, label: '4 jan.', over: true, planned: 38 },
      { capacity: 32, label: '11 jan.', over: false, planned: 30 },
      { capacity: 32, label: '18 jan.', over: false, planned: 12 },
    ],
    role: 'Desenvolvimento',
    spare: 14,
    thisWeek: { capacity: 32, over: true, planned: 46 },
    timeOff: null,
    unestimated: 2,
  },
  {
    id: 'camila',
    level: 'balanced',
    load: 0.94,
    name: 'Camila Duarte',
    nextWeeks: [
      { capacity: 32, label: '4 jan.', over: false, planned: 28 },
      { capacity: 32, label: '11 jan.', over: true, planned: 34 },
      { capacity: 32, label: '18 jan.', over: false, planned: 20 },
    ],
    role: 'Produto',
    spare: 2,
    thisWeek: { capacity: 32, over: false, planned: 30 },
    timeOff: null,
    unestimated: 0,
  },
  {
    id: 'helena',
    level: 'free',
    load: 0.75,
    name: 'Helena Prado',
    nextWeeks: [
      { capacity: 0, label: '4 jan.', over: true, planned: 8 },
      { capacity: 0, label: '11 jan.', over: false, planned: 0 },
      { capacity: 32, label: '18 jan.', over: false, planned: 26 },
    ],
    role: 'Design',
    spare: 8,
    thisWeek: { capacity: 32, over: false, planned: 24 },
    timeOff: 'Férias de 4 a 15 de jan.',
    unestimated: 1,
  },
  {
    id: 'otavio',
    level: 'free',
    load: 0.56,
    name: 'Otávio Reis',
    nextWeeks: [
      { capacity: 16, label: '4 jan.', over: false, planned: 6 },
      { capacity: 16, label: '11 jan.', over: false, planned: 4 },
      { capacity: 16, label: '18 jan.', over: false, planned: 0 },
    ],
    role: 'Jurídico',
    spare: 7,
    thisWeek: { capacity: 16, over: false, planned: 9 },
    timeOff: null,
    unestimated: 0,
  },
  {
    id: 'bruna',
    level: 'free',
    load: 0.44,
    name: 'Bruna Leal',
    nextWeeks: [
      { capacity: 32, label: '4 jan.', over: false, planned: 10 },
      { capacity: 32, label: '11 jan.', over: false, planned: 6 },
      { capacity: 32, label: '18 jan.', over: false, planned: 0 },
    ],
    role: 'Desenvolvimento',
    spare: 18,
    thisWeek: { capacity: 32, over: false, planned: 14 },
    timeOff: null,
    unestimated: 5,
  },
]

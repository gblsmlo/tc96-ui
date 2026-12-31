import { revenue2Texts } from '@tc96/locales/pt-BR/blocks/data/revenue'
import { collectionType, defineCollection } from '@tc96/patterns'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'

const { labels, texts } = revenue2Texts
const { health: healths } = labels.options

type Trend = 'down' | 'up'

interface Account {
  arr: number
  color: string
  health: keyof typeof healths
  id: string
  name: string
  nrr: number
  nrrTrend: Trend
  openable?: boolean
  owner: string
  regionId: string
  renewal: string
}

export const accountsCollection = defineCollection({
  key: 'revenue-regions',
  record: {
    type: collectionType<Account>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'account', size: 280, loading: 'title' },
    { id: 'owner', size: 220, hideable: true, loading: 'avatar' },
    { id: 'health', size: 130, hideable: true, loading: 'badge' },
    { id: 'arr', size: 150, align: 'end', hideable: true },
    { id: 'nrr', size: 130, align: 'end', hideable: true },
    { id: 'renewal', size: 190, align: 'end', hideable: true },
  ],
  filters: {
    health: { options: ['healthy', 'watch', 'atRisk'], icon: 'health' },
  },
  groupings: { region: { field: 'regionId', options: 'regions' } },
  events: {
    collapseGroups: collectionType<readonly string[]>(),
    export: collectionType<null>(),
    search: collectionType<string>(),
  },
  density: true,
  savePreference: true,
  defaults: { groupBy: 'region' },
  labels,
  texts,
})

export const regions = [
  {
    description: 'Contas estratégicas dos EUA e do Canadá',
    id: 'na',
    label: 'América do Norte',
  },
  {
    description: 'Carteira da Europa, Oriente Médio e África',
    id: 'emea',
    label: 'EMEA',
  },
  {
    description: 'Território de crescimento da Ásia-Pacífico',
    id: 'apac',
    label: 'APAC',
  },
  {
    description: 'Contas emergentes da América Latina',
    id: 'latam',
    label: 'LATAM',
  },
]

export const accountsRules: CollectionRules<Account> = {
  definition: accountsCollection,
  groups: { region: regions.map(({ id }) => id) },
}

export const accountHealthOptions = [
  { ...statusAppearance.done, label: healths.healthy, value: 'healthy' },
  { ...statusAppearance['in-review'], label: healths.watch, value: 'watch' },
  { ...statusAppearance.blocked, label: healths.atRisk, value: 'atRisk' },
]

export interface RegionTotal {
  arr: number
  description: string
  id: string
  nextRenewal: string
  nrr: number
  nrrTrend: Trend
}

export const regionTotals = (accounts: readonly Account[]): RegionTotal[] =>
  regions.flatMap(({ description, id }) => {
    const held = accounts.filter(({ regionId }) => regionId === id)
    const [nextRenewal] = held.map(({ renewal }) => renewal).sort()
    if (!nextRenewal) return []
    const arr = held.reduce((sum, account) => sum + account.arr, 0)
    const nrr =
      held.reduce((sum, account) => sum + account.arr * account.nrr, 0) / arr
    const nrrTrend = nrr < 1 ? 'down' : 'up'
    return { arr, description, id, nextRenewal, nrr, nrrTrend }
  })

export const accounts: Account[] = [
  {
    id: 'northwind',
    name: 'Northwind Comércio',
    color: 'var(--success-foreground)',
    regionId: 'na',
    owner: 'Bruna Holanda',
    health: 'healthy',
    arr: 920000,
    nrr: 1.24,
    nrrTrend: 'up',
    renewal: '2026-09-14',
  },
  {
    id: 'cedar',
    name: 'Cedar Saúde',
    color: 'var(--foreground)',
    regionId: 'na',
    owner: 'Edson Brás',
    health: 'watch',
    arr: 760000,
    nrr: 1.03,
    nrrTrend: 'up',
    renewal: '2026-07-02',
  },
  {
    id: 'vantage',
    name: 'Vantage Robótica',
    color: 'var(--destructive-foreground)',
    regionId: 'na',
    owner: 'Bruna Holanda',
    health: 'healthy',
    arr: 410000,
    nrr: 1.18,
    nrrTrend: 'up',
    renewal: '2026-11-21',
  },
  {
    id: 'brightline',
    name: 'Brightline Mídia',
    color: 'var(--destructive-foreground)',
    regionId: 'na',
    owner: 'Mirela Rocha',
    health: 'atRisk',
    arr: 285000,
    nrr: 0.92,
    nrrTrend: 'down',
    renewal: '2026-06-30',
  },
  {
    id: 'summit',
    name: 'Summit Analytics',
    color: 'var(--success-foreground)',
    regionId: 'na',
    owner: 'Edson Brás',
    health: 'healthy',
    arr: 138000,
    nrr: 1.29,
    nrrTrend: 'up',
    renewal: '2026-10-09',
  },
  {
    id: 'banyan',
    name: 'Banyan Agritech',
    color: 'var(--foreground)',
    regionId: 'na',
    owner: 'Sara Mendes',
    health: 'healthy',
    arr: 124000,
    nrr: 1.32,
    nrrTrend: 'up',
    renewal: '2026-11-12',
  },
  {
    id: 'andes',
    name: 'Andes Fintech',
    color: 'var(--success-foreground)',
    regionId: 'na',
    owner: 'Noel Albuquerque',
    health: 'healthy',
    arr: 268000,
    nrr: 1.22,
    nrrTrend: 'up',
    renewal: '2026-10-30',
  },
  {
    id: 'hanse',
    name: 'Hanse Logística',
    color: 'var(--foreground)',
    regionId: 'emea',
    owner: 'Mirela Rocha',
    health: 'healthy',
    arr: 1240000,
    nrr: 1.12,
    nrrTrend: 'up',
    renewal: '2026-08-18',
  },
  {
    id: 'lumen',
    name: 'Lumen Energia',
    color: 'var(--success-foreground)',
    regionId: 'emea',
    owner: 'Sara Mendes',
    health: 'watch',
    arr: 980000,
    nrr: 1.01,
    nrrTrend: 'up',
    renewal: '2026-06-24',
  },
  {
    id: 'atlas',
    name: 'Atlas Seguros',
    color: 'var(--foreground)',
    regionId: 'emea',
    owner: 'Noel Albuquerque',
    health: 'atRisk',
    arr: 455000,
    nrr: 0.88,
    nrrTrend: 'down',
    renewal: '2026-07-15',
  },
  {
    id: 'nordlys',
    name: 'Nordlys Varejo',
    color: 'var(--foreground)',
    regionId: 'emea',
    owner: 'Edson Brás',
    health: 'healthy',
    arr: 520000,
    nrr: 1.16,
    nrrTrend: 'up',
    renewal: '2026-12-03',
  },
  {
    id: 'sahara',
    name: 'Sahara Telecom',
    color: 'var(--destructive-foreground)',
    regionId: 'emea',
    owner: 'Bruna Holanda',
    health: 'healthy',
    arr: 210000,
    nrr: 1.21,
    nrrTrend: 'up',
    renewal: '2027-01-20',
  },
  {
    id: 'meridian',
    name: 'Meridian Pagamentos',
    color: 'var(--success-foreground)',
    regionId: 'emea',
    owner: 'Mirela Rocha',
    health: 'watch',
    arr: 90000,
    nrr: 0.97,
    nrrTrend: 'down',
    renewal: '2026-09-01',
  },
  {
    id: 'kaiyo',
    name: 'Kaiyo Marítima',
    color: 'var(--success-foreground)',
    regionId: 'apac',
    owner: 'Sara Mendes',
    health: 'healthy',
    arr: 640000,
    nrr: 1.14,
    nrrTrend: 'up',
    renewal: '2026-06-27',
  },
  {
    id: 'lotus',
    name: 'Lotus Educação',
    color: 'var(--foreground)',
    regionId: 'apac',
    owner: 'Noel Albuquerque',
    health: 'healthy',
    arr: 480000,
    nrr: 1.09,
    nrrTrend: 'up',
    renewal: '2026-10-11',
  },
  {
    id: 'sakura',
    name: 'Sakura Games',
    color: 'var(--foreground)',
    regionId: 'apac',
    owner: 'Edson Brás',
    health: 'atRisk',
    arr: 300000,
    nrr: 0.94,
    nrrTrend: 'down',
    renewal: '2026-08-05',
  },
  {
    id: 'koala',
    name: 'Koala Viagens',
    color: 'var(--destructive-foreground)',
    regionId: 'apac',
    owner: 'Bruna Holanda',
    health: 'healthy',
    arr: 205000,
    nrr: 1.08,
    nrrTrend: 'up',
    renewal: '2026-12-19',
  },
  {
    id: 'pampa',
    name: 'Pampa Agro',
    color: 'var(--success-foreground)',
    regionId: 'latam',
    owner: 'Noel Albuquerque',
    health: 'healthy',
    arr: 260000,
    nrr: 1.15,
    nrrTrend: 'up',
    renewal: '2026-06-22',
  },
  {
    id: 'cordilheira',
    name: 'Cordilheira Mineração',
    color: 'var(--destructive-foreground)',
    regionId: 'latam',
    owner: 'Sara Mendes',
    health: 'watch',
    arr: 190000,
    nrr: 1.02,
    nrrTrend: 'up',
    renewal: '2026-09-28',
  },
  {
    id: 'caribe',
    name: 'Caribe Hotéis',
    color: 'var(--info-foreground)',
    regionId: 'latam',
    owner: 'Mirela Rocha',
    health: 'healthy',
    arr: 100000,
    nrr: 1.06,
    nrrTrend: 'up',
    renewal: '2026-11-02',
  },
]

import { finance12Texts } from '@tc96/locales/pt-BR/blocks/data/finance'
import { collectionType, defineCollection } from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'

interface InvestmentHolding {
  averagePriceCents: number
  canRecordIncome: boolean
  classId: string
  id: string
  priceCents: number
  /** Units held; a fund or a crypto asset holds a fraction. */
  quantity: number
  /** The value now less what was paid. */
  returnCents: number
  /** The return over what was paid. */
  returnRatio: number
  /** The part of the portfolio. */
  share: number
  ticker: string | null
  title: string
  valueCents: number
}

export const holdingsCollection = defineCollection({
  key: 'finance-investment-holdings',
  record: {
    type: collectionType<InvestmentHolding>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  columns: [
    { id: 'title', sort: 'title', size: 260, loading: 'title' },
    { id: 'quantity', size: 130, hideable: true },
    { id: 'averagePrice', size: 150, hideable: true, icon: 'amount' },
    { id: 'price', size: 150, hideable: true, icon: 'amount' },
    { id: 'value', sort: 'value', size: 160, icon: 'amount' },
    { id: 'return', sort: 'return', size: 210, hideable: true },
    { id: 'share', sort: 'share', size: 150, hideable: true },
  ],
  sorts: ['title', 'value', 'return', 'share'],
  groupings: { class: { field: 'classId', options: 'classes' } },
  actions: {
    income: { on: 'row', icon: 'income', when: { canRecordIncome: true } },
  },
  events: { export: collectionType<null>() },
  create: { options: ['buy', 'sell'] },
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: {
    groupBy: 'class',
    pageSize: 20,
    sort: { id: 'value', direction: 'desc' },
  },
  labels: finance12Texts.labels,
  texts: finance12Texts.texts,
})

/** The classes of the portfolio, each with its value and its part of the whole. */
export const investmentClasses = [
  { id: 'stocks', label: 'Ações', share: 0.2273, valueCents: 1_961_200 },
  {
    id: 'real-estate',
    label: 'Fundos imobiliários',
    share: 0.14152,
    valueCents: 1_221_250,
  },
  {
    id: 'fixed-income',
    label: 'Renda fixa',
    share: 0.4246,
    valueCents: 3_663_695,
  },
  { id: 'funds', label: 'Fundos', share: 0.0631, valueCents: 544_302 },
  { id: 'crypto', label: 'Cripto', share: 0.1436, valueCents: 1_238_925 },
]

export const holdingsRules = {
  definition: holdingsCollection,
  fields: { return: 'returnCents', value: 'valueCents' },
  groups: { class: investmentClasses.map(({ id }) => id) },
} satisfies CollectionRules<InvestmentHolding>

export const holdings: readonly InvestmentHolding[] = [
  {
    averagePriceCents: 2_840,
    canRecordIncome: true,
    classId: 'stocks',
    id: 'itub4',
    priceCents: 3_315,
    quantity: 200,
    returnCents: 95_000,
    returnRatio: 0.1673,
    share: 0.0768,
    ticker: 'ITUB4',
    title: 'Itaú Unibanco PN',
    valueCents: 663_000,
  },
  {
    averagePriceCents: 3_680,
    canRecordIncome: true,
    classId: 'stocks',
    id: 'petr4',
    priceCents: 3_412,
    quantity: 150,
    returnCents: -40_200,
    returnRatio: -0.0728,
    share: 0.0593,
    ticker: 'PETR4',
    title: 'Petrobras PN',
    valueCents: 511_800,
  },
  {
    averagePriceCents: 3_890,
    canRecordIncome: true,
    classId: 'stocks',
    id: 'wege3',
    priceCents: 5_240,
    quantity: 80,
    returnCents: 108_000,
    returnRatio: 0.347,
    share: 0.0486,
    ticker: 'WEGE3',
    title: 'WEG ON',
    valueCents: 419_200,
  },
  {
    averagePriceCents: 6_850,
    canRecordIncome: true,
    classId: 'stocks',
    id: 'vale3',
    priceCents: 6_120,
    quantity: 60,
    returnCents: -43_800,
    returnRatio: -0.1066,
    share: 0.0426,
    ticker: 'VALE3',
    title: 'Vale ON',
    valueCents: 367_200,
  },
  {
    averagePriceCents: 15_800,
    canRecordIncome: true,
    classId: 'real-estate',
    id: 'hglg11',
    priceCents: 16_230,
    quantity: 25,
    returnCents: 10_750,
    returnRatio: 0.0272,
    share: 0.047,
    ticker: 'HGLG11',
    title: 'CSHG Logística',
    valueCents: 405_750,
  },
  {
    averagePriceCents: 14_120,
    canRecordIncome: true,
    classId: 'real-estate',
    id: 'knri11',
    priceCents: 13_690,
    quantity: 30,
    returnCents: -12_900,
    returnRatio: -0.0305,
    share: 0.0476,
    ticker: 'KNRI11',
    title: 'Kinea Renda Imobiliária',
    valueCents: 410_700,
  },
  {
    averagePriceCents: 1_012,
    canRecordIncome: true,
    classId: 'real-estate',
    id: 'mxrf11',
    priceCents: 1_012,
    quantity: 400,
    returnCents: 0,
    returnRatio: 0,
    share: 0.0469,
    ticker: 'MXRF11',
    title: 'Maxi Renda',
    valueCents: 404_800,
  },
  {
    averagePriceCents: 1_385_000,
    canRecordIncome: true,
    classId: 'fixed-income',
    id: 'selic',
    priceCents: 1_461_200,
    quantity: 1.35,
    returnCents: 102_870,
    returnRatio: 0.055,
    share: 0.2286,
    ticker: null,
    title: 'Tesouro Selic 2029',
    valueCents: 1_972_620,
  },
  {
    averagePriceCents: 1_000_000,
    canRecordIncome: true,
    classId: 'fixed-income',
    id: 'cdb',
    priceCents: 1_087_430,
    quantity: 1,
    returnCents: 87_430,
    returnRatio: 0.0874,
    share: 0.126,
    ticker: null,
    title: 'CDB 110% do CDI',
    valueCents: 1_087_430,
  },
  {
    averagePriceCents: 298_000,
    canRecordIncome: true,
    classId: 'fixed-income',
    id: 'ipca',
    priceCents: 287_450,
    quantity: 2.1,
    returnCents: -22_155,
    returnRatio: -0.0354,
    share: 0.07,
    ticker: null,
    title: 'Tesouro IPCA+ 2035',
    valueCents: 603_645,
  },
  {
    averagePriceCents: 1_600,
    canRecordIncome: true,
    classId: 'funds',
    id: 'multi',
    priceCents: 1_742,
    quantity: 312.4581,
    returnCents: 44_369,
    returnRatio: 0.0887,
    share: 0.0631,
    ticker: null,
    title: 'Fundo multimercado',
    valueCents: 544_302,
  },
  {
    averagePriceCents: 31_000_000,
    canRecordIncome: false,
    classId: 'crypto',
    id: 'btc',
    priceCents: 38_250_000,
    quantity: 0.0185,
    returnCents: 134_125,
    returnRatio: 0.2339,
    share: 0.082,
    ticker: 'BTC',
    title: 'Bitcoin',
    valueCents: 707_625,
  },
  {
    averagePriceCents: 1_420_000,
    canRecordIncome: false,
    classId: 'crypto',
    id: 'eth',
    priceCents: 1_265_000,
    quantity: 0.42,
    returnCents: -65_100,
    returnRatio: -0.1092,
    share: 0.0616,
    ticker: 'ETH',
    title: 'Ethereum',
    valueCents: 531_300,
  },
]

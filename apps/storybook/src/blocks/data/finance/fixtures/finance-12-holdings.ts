import type {
  InvestmentClass,
  InvestmentHolding,
} from '@tc96/blocks/data/finance/finance-12'

const classNames = [
  { id: 'stocks', label: 'Ações' },
  { id: 'real-estate', label: 'Fundos imobiliários' },
  { id: 'fixed-income', label: 'Renda fixa' },
  { id: 'funds', label: 'Fundos' },
  { id: 'crypto', label: 'Cripto' },
] as const

type ClassId = (typeof classNames)[number]['id']

const position = (
  id: string,
  title: string,
  ticker: string | null,
  classId: ClassId,
  quantity: number,
  averagePriceCents: number,
  priceCents: number,
) => {
  const costCents = Math.round(quantity * averagePriceCents)
  const valueCents = Math.round(quantity * priceCents)
  return {
    averagePriceCents,
    canRecordIncome: classId !== 'crypto',
    classId,
    id,
    priceCents,
    quantity,
    returnCents: valueCents - costCents,
    returnRatio: (valueCents - costCents) / costCents,
    ticker,
    title,
    valueCents,
  }
}

const positions = [
  position('itub4', 'Itaú Unibanco PN', 'ITUB4', 'stocks', 200, 2840, 3315),
  position('petr4', 'Petrobras PN', 'PETR4', 'stocks', 150, 3680, 3412),
  position('wege3', 'WEG ON', 'WEGE3', 'stocks', 80, 3890, 5240),
  position('vale3', 'Vale ON', 'VALE3', 'stocks', 60, 6850, 6120),
  position(
    'hglg11',
    'CSHG Logística',
    'HGLG11',
    'real-estate',
    25,
    15_800,
    16_230,
  ),
  position(
    'knri11',
    'Kinea Renda Imobiliária',
    'KNRI11',
    'real-estate',
    30,
    14_120,
    13_690,
  ),
  position('mxrf11', 'Maxi Renda', 'MXRF11', 'real-estate', 400, 1012, 1012),
  position(
    'selic',
    'Tesouro Selic 2029',
    null,
    'fixed-income',
    1.35,
    1_385_000,
    1_461_200,
  ),
  position(
    'cdb',
    'CDB 110% do CDI',
    null,
    'fixed-income',
    1,
    1_000_000,
    1_087_430,
  ),
  position(
    'ipca',
    'Tesouro IPCA+ 2035',
    null,
    'fixed-income',
    2.1,
    298_000,
    287_450,
  ),
  position('multi', 'Fundo multimercado', null, 'funds', 312.4581, 1600, 1742),
  position('btc', 'Bitcoin', 'BTC', 'crypto', 0.0185, 31_000_000, 38_250_000),
  position('eth', 'Ethereum', 'ETH', 'crypto', 0.42, 1_420_000, 1_265_000),
]

const valueOf = (holdings: readonly { valueCents: number }[]) =>
  holdings.reduce((sum, { valueCents }) => sum + valueCents, 0)

const portfolioCents = valueOf(positions)

/** The portfolio Helena and Rafael keep for the long run. */
export const householdHoldings: readonly InvestmentHolding[] = positions.map(
  (holding) => ({ ...holding, share: holding.valueCents / portfolioCents }),
)

/** What the server adds up for each class over every holding it found, before it cuts the page. */
export function investmentClassesOf(
  holdings: readonly InvestmentHolding[],
): InvestmentClass[] {
  return classNames.map(({ id, label }) => {
    const valueCents = valueOf(holdings.filter(({ classId }) => classId === id))
    return { id, label, share: valueCents / portfolioCents, valueCents }
  })
}

export const householdInvestmentClasses = investmentClassesOf(householdHoldings)

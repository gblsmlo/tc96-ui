import type { StoredCollectionView } from '../../shared/collection-storage.ts'
import type {
  MetaCampaign,
  MetaCampaignStatus,
} from '@tc96/blocks/data/campaigns/campaigns-2'

type Settings = Omit<
  MetaCampaign,
  | 'budgetShare'
  | 'children'
  | 'costPerResult'
  | 'costPerResultDelta'
  | 'impressions'
  | 'level'
  | 'newBuyers'
  | 'reach'
  | 'results'
  | 'resultsDelta'
  | 'roas'
  | 'spend'
>

interface Previous {
  readonly results: number
  readonly spend: number
}

interface Sales {
  /** Buyers in the `new` segment. */
  readonly newBuyers: number
  readonly revenue: number
}

interface Totals {
  readonly previous: Previous
  readonly sales: Sales
}

const totalsById = new Map<string, Totals>()

const withRates = (
  record: MetaCampaign,
  { previous, sales }: Totals,
): MetaCampaign => {
  const { id, results, spend } = record
  totalsById.set(id, { previous, sales })
  if (results === 0) return record
  const costPerResult = spend / results
  return {
    ...record,
    costPerResult,
    ...(previous.results > 0 && {
      costPerResultDelta:
        costPerResult / (previous.spend / previous.results) - 1,
      resultsDelta: results / previous.results - 1,
    }),
    ...(sales.revenue > 0 && {
      newBuyers: sales.newBuyers / results,
      roas: sales.revenue / spend,
    }),
  }
}

const ad = (
  id: string,
  name: string,
  status: MetaCampaignStatus,
  [spend, impressions, reach, results]: readonly number[],
  previous: Previous = { results: 0, spend: 0 },
  sales: Sales = { newBuyers: 0, revenue: 0 },
) =>
  withRates(
    { id, impressions, level: 'ad', name, reach, results, spend, status },
    { previous, sales },
  )

const total = (
  children: readonly MetaCampaign[],
  of: (record: MetaCampaign, totals: Totals) => number,
) =>
  children.reduce((sum, record) => {
    const totals = totalsById.get(record.id)
    return totals ? sum + of(record, totals) : sum
  }, 0)

/** A parent with the sums of its children; the reach is lower than their sum, because one account can see several ads. */
const parent = (
  level: 'ad-set' | 'campaign',
  settings: Settings,
  children: readonly MetaCampaign[],
) =>
  withRates(
    {
      ...settings,
      children,
      impressions: total(children, ({ impressions }) => impressions),
      level,
      reach: Math.round(
        total(children, ({ reach }) => reach) *
          (children.length > 1 ? 0.86 : 1),
      ),
      results: total(children, ({ results }) => results),
      spend: total(children, ({ spend }) => spend),
    },
    {
      previous: {
        results: total(children, (_, { previous }) => previous.results),
        spend: total(children, (_, { previous }) => previous.spend),
      },
      sales: {
        newBuyers: total(children, (_, { sales }) => sales.newBuyers),
        revenue: total(children, (_, { sales }) => sales.revenue),
      },
    },
  )

const periodDays = 30

const periodAmount = ({ budget, children = [] }: MetaCampaign): number =>
  budget
    ? budget.amount * (budget.period === 'daily' ? periodDays : 1)
    : children.reduce((sum, child) => sum + periodAmount(child), 0)

/** The share of the budget a record draws from: its own, or the one of its parent. The ROAS target is of the whole campaign. */
const withBudgetShare = (
  record: MetaCampaign,
  parentAmount = 0,
  parentTarget?: number,
): MetaCampaign => {
  const amount = periodAmount(record) || parentAmount
  const roasTarget = record.roasTarget ?? parentTarget
  return {
    ...record,
    budgetShare: record.spend / amount,
    children: record.children?.map((child) =>
      withBudgetShare(child, amount, roasTarget),
    ),
    roasTarget,
  }
}

const campaigns: readonly MetaCampaign[] = [
  parent(
    'campaign',
    {
      budget: { amount: 1500, period: 'daily' },
      id: 'm1',
      name: 'Liquidação de Primavera',
      objective: 'sales',
      roasTarget: 4.5,
      status: 'active',
    },
    [
      parent(
        'ad-set',
        {
          destination: 'website',
          id: 'm1-1',
          learning: 'success',
          name: 'Compradores dos últimos 180 dias',
          platforms: ['facebook', 'instagram'],
          status: 'active',
        },
        [
          ad(
            'm1-1-1',
            'Carrossel de mais vendidos',
            'active',
            [9800, 412000, 148000, 312],
            { results: 286, spend: 9400 },
            { newBuyers: 128, revenue: 62720 },
          ),
          ad(
            'm1-1-2',
            'Vídeo de 15 segundos',
            'active',
            [6400, 305000, 121000, 171],
            { results: 180, spend: 6250 },
            { newBuyers: 82, revenue: 33280 },
          ),
          ad(
            'm1-1-3',
            'Imagem com cupom',
            'paused',
            [1200, 58000, 31000, 19],
            { results: 24, spend: 1300 },
            { newBuyers: 6, revenue: 2880 },
          ),
        ],
      ),
      parent(
        'ad-set',
        {
          destination: 'website',
          id: 'm1-2',
          learning: 'learning',
          name: 'Público semelhante a 1%',
          status: 'active',
        },
        [
          ad(
            'm1-2-1',
            'Coleção de primavera',
            'active',
            [5100, 268000, 176000, 88],
            undefined,
            { newBuyers: 66, revenue: 17850 },
          ),
          ad('m1-2-2', 'Depoimento de cliente', 'pending-review', [0, 0, 0, 0]),
        ],
      ),
    ],
  ),
  parent(
    'campaign',
    {
      budget: { amount: 500, period: 'daily' },
      id: 'm7',
      name: 'Remarketing de Carrinho',
      objective: 'sales',
      roasTarget: 6,
      status: 'active',
    },
    [
      parent(
        'ad-set',
        {
          destination: 'website',
          id: 'm7-1',
          learning: 'success',
          name: 'Abandono nos últimos 14 dias',
          platforms: ['instagram'],
          status: 'active',
        },
        [
          ad(
            'm7-1-1',
            'Lembrete com frete grátis',
            'active',
            [8600, 226000, 54000, 274],
            { results: 291, spend: 8200 },
            { newBuyers: 52, revenue: 46400 },
          ),
          ad(
            'm7-1-2',
            'Produtos vistos',
            'active',
            [3900, 118000, 37000, 131],
            { results: 118, spend: 3850 },
            { newBuyers: 21, revenue: 20670 },
          ),
        ],
      ),
    ],
  ),
  parent(
    'campaign',
    {
      id: 'm2',
      name: 'Atendimento pelo WhatsApp',
      objective: 'engagement',
      status: 'active',
    },
    [
      parent(
        'ad-set',
        {
          budget: { amount: 300, period: 'daily' },
          destination: 'whatsapp',
          id: 'm2-1',
          learning: 'success',
          name: 'Capital e região metropolitana',
          platforms: ['facebook', 'instagram', 'whatsapp'],
          status: 'active',
        },
        [
          ad(
            'm2-1-1',
            'Fale com um consultor',
            'active',
            [4300, 196000, 92000, 538],
            { results: 490, spend: 4200 },
          ),
          ad(
            'm2-1-2',
            'Orçamento em 5 minutos',
            'active',
            [3700, 171000, 84000, 402],
            { results: 418, spend: 3800 },
          ),
        ],
      ),
      parent(
        'ad-set',
        {
          budget: { amount: 120, period: 'daily' },
          destination: 'messenger',
          id: 'm2-2',
          learning: 'fail',
          name: 'Interior do estado',
          platforms: ['facebook', 'messenger'],
          status: 'active',
        },
        [
          ad(
            'm2-2-1',
            'Tire suas dúvidas',
            'active',
            [1150, 64000, 38000, 41],
            { results: 46, spend: 1100 },
          ),
        ],
      ),
    ],
  ),
  parent(
    'campaign',
    {
      budget: { amount: 40000, period: 'lifetime' },
      id: 'm3',
      name: 'Lançamento Linha Verão',
      objective: 'awareness',
      status: 'paused',
    },
    [
      parent(
        'ad-set',
        {
          destination: 'website',
          id: 'm3-1',
          name: 'Mulheres de 25 a 44 anos',
          platforms: ['facebook', 'instagram', 'threads', 'audience-network'],
          status: 'campaign-paused',
        },
        [
          ad(
            'm3-1-1',
            'Vídeo do lançamento',
            'campaign-paused',
            [21600, 2940000, 1210000, 48200],
            { results: 51400, spend: 21900 },
          ),
          ad(
            'm3-1-2',
            'Bastidores da coleção',
            'campaign-paused',
            [9400, 1310000, 690000, 19700],
            { results: 18100, spend: 9100 },
          ),
        ],
      ),
    ],
  ),
  parent(
    'campaign',
    {
      id: 'm4',
      name: 'Cadastro Black Friday',
      objective: 'leads',
      status: 'with-issues',
    },
    [
      parent(
        'ad-set',
        {
          budget: { amount: 5000, period: 'lifetime' },
          destination: 'on-ad',
          id: 'm4-1',
          name: 'Visitantes do site',
          platforms: ['facebook', 'instagram'],
          status: 'active',
        },
        [
          ad(
            'm4-1-1',
            'Formulário de lista VIP',
            'active',
            [3200, 214000, 97000, 430],
            { results: 402, spend: 3150 },
          ),
          ad('m4-1-2', 'Contagem regressiva', 'disapproved', [0, 0, 0, 0]),
        ],
      ),
      parent(
        'ad-set',
        {
          budget: { amount: 2000, period: 'lifetime' },
          destination: 'instagram-direct',
          id: 'm4-2',
          name: 'Seguidores do perfil',
          platforms: ['facebook', 'instagram'],
          status: 'paused',
        },
        [
          ad(
            'm4-2-1',
            'Chamada nos stories',
            'ad-set-paused',
            [740, 52000, 29000, 63],
            { results: 70, spend: 760 },
          ),
        ],
      ),
    ],
  ),
  parent(
    'campaign',
    {
      budget: { amount: 400, period: 'daily' },
      id: 'm5',
      name: 'Instalação do App',
      objective: 'app-promotion',
      status: 'active',
    },
    [
      parent(
        'ad-set',
        {
          destination: 'app',
          id: 'm5-1',
          learning: 'success',
          name: 'Clientes sem o app',
          status: 'active',
        },
        [
          ad(
            'm5-1-1',
            'Primeira compra com desconto',
            'active',
            [7900, 684000, 402000, 1960],
            { results: 1720, spend: 7450 },
          ),
        ],
      ),
    ],
  ),
  parent(
    'campaign',
    {
      budget: { amount: 6000, period: 'lifetime' },
      id: 'm6',
      name: 'Guia de Presentes de Natal',
      objective: 'traffic',
      status: 'archived',
    },
    [
      parent(
        'ad-set',
        {
          destination: 'website',
          id: 'm6-1',
          name: 'Interesse em presentes',
          platforms: ['facebook', 'instagram'],
          status: 'archived',
        },
        [
          ad(
            'm6-1-1',
            'Guia completo',
            'archived',
            [5980, 497000, 233000, 8140],
            { results: 7600, spend: 5800 },
          ),
        ],
      ),
    ],
  ),
]

export const metaCampaigns = campaigns.map((campaign) =>
  withBudgetShare(campaign),
)

export const metaCampaignSavedViews: readonly StoredCollectionView[] = [
  {
    id: 'active-sales',
    label: 'Vendas ativas por ROAS',
    settings: {
      filters: { status: 'active', objective: 'sales' },
      sort: { direction: 'desc', id: 'roas' },
    },
  },
  {
    id: 'whatsapp-engagement',
    label: 'Conversas no WhatsApp',
    settings: {
      filters: {
        status: 'active',
        objective: 'engagement',
        platform: 'whatsapp',
      },
      sort: { direction: 'asc', id: 'costPerResult' },
    },
  },
  {
    id: 'active-instagram',
    label: 'Instagram ativo por resultados',
    settings: {
      filters: { status: 'active', platform: 'instagram' },
      sort: { direction: 'desc', id: 'results' },
    },
  },
]

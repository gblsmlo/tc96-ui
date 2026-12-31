import { bottts } from '@dicebear/collection'
import { createAvatar } from '@dicebear/core'
import {
  BrainIcon,
  FileTextIcon,
  GlobeIcon,
  MagnifyingGlassIcon,
  TerminalIcon,
  WrenchIcon,
} from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import type { ChatChip } from '../../fixtures/chat-composer.tsx'

export interface Agent {
  avatar: string
  name: string
}

export interface RunStep {
  call?: string
  icon: ReactNode
  id: string
  result: string
  title: string
}

export interface UserMessage {
  chips?: readonly ChatChip[]
  id: string
  role: 'user'
  text: string
}

export interface AgentMessage {
  agent: Agent
  code?: { code: string; language: string }
  feedback?: 'down' | 'up'
  id: string
  paragraphs: readonly string[]
  role: 'assistant'
  run?: { seconds: number; steps: readonly RunStep[] }
  sources?: readonly { href: string; id: string; title: string }[]
}

export type ThreadMessage = AgentMessage | UserMessage

const agentAvatar = (seed: string) =>
  createAvatar(bottts, { backgroundColor: ['e5e7eb'], seed }).toDataUri()

export const agents = {
  data: { avatar: agentAvatar('dados'), name: 'Agente de dados' },
  finance: { avatar: agentAvatar('financeiro'), name: 'Agente financeiro' },
  support: {
    avatar: agentAvatar('atendimento'),
    name: 'Agente de atendimento',
  },
}

const clientsFile: ChatChip = {
  icon: <FileTextIcon aria-hidden="true" />,
  id: 'chip-clients',
  label: 'clientes.csv',
}

export const copilotChips: ChatChip[] = [
  clientsFile,
  {
    icon: <GlobeIcon aria-hidden="true" />,
    id: 'chip-dashboard',
    label: 'Painel de receita',
  },
]

const churnQuery = `select
  plano,
  count(*) filter (where cancelado_em is not null) as cancelados,
  count(*) as total,
  round(100.0 * count(*) filter (where cancelado_em is not null) / count(*), 1) as churn
from assinaturas
where iniciado_em < date '2026-10-01'
group by plano
order by churn desc;`

export const copilotMessages: ThreadMessage[] = [
  {
    chips: [clientsFile],
    id: 'm1',
    role: 'user',
    text: 'Preciso do churn por plano no último trimestre. Pode montar a consulta?',
  },
  {
    agent: agents.data,
    code: { code: churnQuery, language: 'SQL' },
    id: 'm2',
    role: 'assistant',
    run: {
      seconds: 6,
      steps: [
        {
          icon: <FileTextIcon aria-hidden="true" />,
          id: 'm2-file',
          result: '4.398 assinaturas',
          title: 'Leu clientes.csv',
        },
        {
          icon: <MagnifyingGlassIcon aria-hidden="true" />,
          id: 'm2-guide',
          result: 'cancelados ÷ ativos no início do período',
          title: 'Buscou a regra de churn no guia de métricas',
        },
        {
          call: 'warehouse.describe_table({ table: "assinaturas" })',
          icon: <WrenchIcon aria-hidden="true" />,
          id: 'm2-schema',
          result: '9 colunas',
          title: 'Conferiu o esquema da tabela',
        },
        {
          call: 'psql analytics --file churn_por_plano.sql',
          icon: <TerminalIcon aria-hidden="true" />,
          id: 'm2-query',
          result: '3 linhas em 0,4 s',
          title: 'Testou a consulta',
        },
      ],
    },
    sources: [
      {
        href: 'https://example.com/metricas/churn',
        id: 's1',
        title: 'Guia de métricas: churn',
      },
      {
        href: 'https://example.com/dados/assinaturas',
        id: 's2',
        title: 'Dicionário da tabela assinaturas',
      },
    ],
    paragraphs: [
      'Montei a consulta considerando só as assinaturas ativas no início do trimestre.',
      'Ela agrupa por plano, conta os cancelamentos e devolve o churn em porcentagem, do maior para o menor.',
    ],
  },
  {
    id: 'm3',
    role: 'user',
    text: 'E qual plano está pior?',
  },
  {
    agent: agents.data,
    feedback: 'up',
    id: 'm4',
    role: 'assistant',
    paragraphs: [
      'Pelos dados de clientes.csv, o plano Básico tem o maior churn: 7,8% no trimestre, contra 3,1% no Pro e 1,4% no Equipe.',
      'Vale olhar o onboarding do Básico: 60% dos cancelamentos acontecem nos primeiros 30 dias.',
    ],
  },
  {
    id: 'm5',
    role: 'user',
    text: 'Quanto isso custa por mês em receita?',
  },
  {
    agent: agents.finance,
    id: 'm6',
    role: 'assistant',
    run: {
      seconds: 4,
      steps: [
        {
          call: 'billing.list_prices({ status: "active" })',
          icon: <WrenchIcon aria-hidden="true" />,
          id: 'm6-prices',
          result: '3 planos',
          title: 'Buscou os preços vigentes',
        },
        {
          icon: <BrainIcon aria-hidden="true" />,
          id: 'm6-scope',
          result: 'só receita recorrente, sem multas nem reembolsos',
          title: 'Definiu o que entra na conta',
        },
        {
          call: 'python receita_perdida.py --plano basico --cancelados 214 --preco 49',
          icon: <TerminalIcon aria-hidden="true" />,
          id: 'm6-revenue',
          result: 'R$ 10.486 no trimestre',
          title: 'Calculou a receita perdida',
        },
      ],
    },
    sources: [
      {
        href: 'https://example.com/financeiro/receita-recorrente',
        id: 's3',
        title: 'Receita recorrente por plano',
      },
    ],
    paragraphs: [
      'O Básico perde cerca de R$ 3.500 de receita recorrente por mês com cancelamentos.',
      'No trimestre, foram 214 clientes e R$ 10.486 de receita mensal a menos. O Pro perdeu menos clientes, mas cada um vale quase três vezes mais: foram 38 clientes e R$ 5.282.',
      'Se o churn do Básico cair para 5%, a receita mensal preservada fica perto de R$ 1.250.',
    ],
  },
  {
    id: 'm7',
    role: 'user',
    text: 'O que esses clientes falam antes de cancelar?',
  },
  {
    agent: agents.support,
    id: 'm8',
    role: 'assistant',
    run: {
      seconds: 9,
      steps: [
        {
          call: 'helpdesk.search({ plan: "basico", status: "cancelado", days: 90 })',
          icon: <WrenchIcon aria-hidden="true" />,
          id: 'm8-search',
          result: '126 conversas',
          title: 'Buscou as conversas de quem cancelou',
        },
        {
          call: 'helpdesk.group_by_topic({ conversations: 126 })',
          icon: <WrenchIcon aria-hidden="true" />,
          id: 'm8-topics',
          result: '3 assuntos com mais casos',
          title: 'Agrupou por assunto',
        },
        {
          icon: <FileTextIcon aria-hidden="true" />,
          id: 'm8-reasons',
          result: 'mesma ordem de assuntos',
          title: 'Comparou com Motivos de cancelamento',
        },
      ],
    },
    sources: [
      {
        href: 'https://example.com/atendimento/conversas',
        id: 's4',
        title: 'Conversas dos últimos 90 dias',
      },
      {
        href: 'https://example.com/atendimento/motivos',
        id: 's5',
        title: 'Motivos de cancelamento',
      },
    ],
    paragraphs: [
      'Li as 126 conversas de quem cancelou o Básico. Três assuntos aparecem mais:',
      '1. Importação de dados: 52 pessoas travaram ao subir a primeira planilha.',
      '2. Convite da equipe: 31 pessoas não acharam onde adicionar colegas.',
      '3. Preço: 18 pessoas compararam com um concorrente mais barato.',
      'Quase metade escreveu na primeira semana e esperou mais de um dia pela resposta.',
    ],
  },
  {
    id: 'm9',
    role: 'user',
    text: 'Então o problema é o começo, não o preço. O que fazemos primeiro?',
  },
  {
    agent: agents.support,
    id: 'm10',
    role: 'assistant',
    paragraphs: [
      'Sugiro começar pela importação, que concentra a maior parte dos casos.',
      'Posso preparar uma resposta pronta com o modelo de planilha e avisar o time quando um cliente novo tiver dois erros seguidos na importação.',
    ],
  },
  {
    id: 'm11',
    role: 'user',
    text: 'Boa. E como eu acompanho se funcionou?',
  },
  {
    agent: agents.data,
    id: 'm12',
    role: 'assistant',
    paragraphs: [
      'Acompanhe dois números por semana, só com clientes novos do Básico:',
      '1. Quantos concluem a primeira importação em até 24 horas. Hoje são 41%.',
      '2. Quantos cancelam nos primeiros 30 dias. Hoje são 4,7%.',
      'O primeiro número deve reagir em uma semana. O segundo leva pelo menos um mês, então não tire conclusões antes disso.',
    ],
  },
]

export const exchange = (
  id: string,
  agent: Agent,
  question: string,
  paragraphs: readonly string[],
): ThreadMessage[] => [
  { id: `${id}-question`, role: 'user', text: question },
  { agent, id: `${id}-answer`, paragraphs, role: 'assistant' },
]

export const copilotReply = (prompt: string) => [
  `Entendi: "${prompt}". Separei os pontos principais e posso detalhar qualquer um deles.`,
  'Se quiser, anexe um arquivo para eu usar os seus dados na resposta.',
]

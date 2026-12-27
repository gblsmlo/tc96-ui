import {
  BookOpenIcon,
  CodeIcon,
  CompassIcon,
  PencilSimpleIcon,
} from '@phosphor-icons/react'
import { bottts } from '@dicebear/collection'
import { createAvatar } from '@dicebear/core'
import type {
  ChatConversation1Agent,
  ChatConversation1Chip,
  ChatConversation1Message,
  ChatConversation1Starter,
} from '@tc96/blocks/ai-agents/chat-conversation/chat-conversation-1'

const agentAvatar = (seed: string) =>
  createAvatar(bottts, { backgroundColor: ['e5e7eb'], seed }).toDataUri()

export const copilotAgents: ChatConversation1Agent[] = [
  { avatar: agentAvatar('dados'), id: 'data', name: 'Agente de dados' },
  {
    avatar: agentAvatar('financeiro'),
    id: 'finance',
    name: 'Agente financeiro',
  },
  {
    avatar: agentAvatar('atendimento'),
    id: 'support',
    name: 'Agente de atendimento',
  },
]

export const copilotStarters: ChatConversation1Starter[] = [
  {
    icon: <PencilSimpleIcon aria-hidden="true" />,
    id: 'create',
    label: 'Criar',
    prompts: [
      'Escreva um e-mail de boas-vindas para novos clientes',
      'Monte a pauta da reunião semanal do time de produto',
      'Sugira três títulos para o post sobre o lançamento',
    ],
  },
  {
    icon: <CompassIcon aria-hidden="true" />,
    id: 'explore',
    label: 'Explorar',
    prompts: [
      'Quais clientes tiveram queda de uso no último mês?',
      'Compare a receita dos planos Pro e Equipe no trimestre',
    ],
  },
  {
    icon: <CodeIcon aria-hidden="true" />,
    id: 'code',
    label: 'Código',
    prompts: [
      'Escreva uma consulta SQL de churn por plano',
      'Explique o que faz este hook de React',
    ],
  },
  {
    icon: <BookOpenIcon aria-hidden="true" />,
    id: 'learn',
    label: 'Aprender',
    prompts: [
      'Explique a diferença entre churn de receita e de clientes',
      'Como calcular o LTV de um cliente?',
    ],
  },
]

export const copilotChips: ChatConversation1Chip[] = [
  { id: 'chip-clients', kind: 'file', label: 'clientes.csv' },
  { id: 'chip-dashboard', kind: 'page', label: 'Painel de receita' },
]

export const churnQuery = `select
  plano,
  count(*) filter (where cancelado_em is not null) as cancelados,
  count(*) as total,
  round(100.0 * count(*) filter (where cancelado_em is not null) / count(*), 1) as churn
from assinaturas
where iniciado_em < date '2026-10-01'
group by plano
order by churn desc;`

export const copilotMessages: ChatConversation1Message[] = [
  {
    chips: [{ id: 'chip-clients', kind: 'file', label: 'clientes.csv' }],
    id: 'm1',
    role: 'user',
    text: 'Preciso do churn por plano no último trimestre. Pode montar a consulta?',
  },
  {
    agentId: 'data',
    code: { code: churnQuery, language: 'SQL' },
    id: 'm2',
    model: 'atlas-pro',
    role: 'assistant',
    run: {
      seconds: 6,
      steps: [
        {
          id: 'm2-file',
          kind: 'file',
          result: '4.398 assinaturas',
          title: 'Leu clientes.csv',
        },
        {
          id: 'm2-guide',
          kind: 'search',
          result: 'cancelados ÷ ativos no início do período',
          title: 'Buscou a regra de churn no guia de métricas',
        },
        {
          call: 'warehouse.describe_table({ table: "assinaturas" })',
          id: 'm2-schema',
          kind: 'tool',
          result: '9 colunas',
          title: 'Conferiu o esquema da tabela',
        },
        {
          call: 'psql analytics --file churn_por_plano.sql',
          id: 'm2-query',
          kind: 'command',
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
    text: 'Montei a consulta considerando só as assinaturas ativas no início do trimestre.\n\nEla agrupa por plano, conta os cancelamentos e devolve o churn em porcentagem, do maior para o menor.',
  },
  {
    id: 'm3',
    role: 'user',
    text: 'E qual plano está pior?',
  },
  {
    agentId: 'data',
    feedback: 'up',
    id: 'm4',
    model: 'atlas-pro',
    role: 'assistant',
    text: 'Pelos dados de clientes.csv, o plano Básico tem o maior churn: 7,8% no trimestre, contra 3,1% no Pro e 1,4% no Equipe.\n\nVale olhar o onboarding do Básico: 60% dos cancelamentos acontecem nos primeiros 30 dias.',
  },
  {
    id: 'm5',
    role: 'user',
    text: 'Quanto isso custa por mês em receita?',
  },
  {
    agentId: 'finance',
    id: 'm6',
    model: 'atlas-pro',
    role: 'assistant',
    run: {
      seconds: 4,
      steps: [
        {
          call: 'billing.list_prices({ status: "active" })',
          id: 'm6-prices',
          kind: 'tool',
          result: '3 planos',
          title: 'Buscou os preços vigentes',
        },
        {
          id: 'm6-scope',
          kind: 'thought',
          result: 'só receita recorrente, sem multas nem reembolsos',
          title: 'Definiu o que entra na conta',
        },
        {
          call: 'python receita_perdida.py --plano basico --cancelados 214 --preco 49',
          id: 'm6-revenue',
          kind: 'command',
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
    text: 'O Básico perde cerca de R$ 3.500 de receita recorrente por mês com cancelamentos.\n\nNo trimestre, foram 214 clientes e R$ 10.486 de receita mensal a menos. O Pro perdeu menos clientes, mas cada um vale quase três vezes mais: foram 38 clientes e R$ 5.282.\n\nSe o churn do Básico cair para 5%, a receita mensal preservada fica perto de R$ 1.250.',
  },
  {
    id: 'm7',
    role: 'user',
    text: 'O que esses clientes falam antes de cancelar?',
  },
  {
    agentId: 'support',
    id: 'm8',
    model: 'atlas-pro',
    role: 'assistant',
    run: {
      seconds: 9,
      steps: [
        {
          call: 'helpdesk.search({ plan: "basico", status: "cancelado", days: 90 })',
          id: 'm8-search',
          kind: 'tool',
          result: '126 conversas',
          title: 'Buscou as conversas de quem cancelou',
        },
        {
          call: 'helpdesk.group_by_topic({ conversations: 126 })',
          id: 'm8-topics',
          kind: 'tool',
          result: '3 assuntos com mais casos',
          title: 'Agrupou por assunto',
        },
        {
          id: 'm8-reasons',
          kind: 'file',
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
    text: 'Li as 126 conversas de quem cancelou o Básico. Três assuntos aparecem mais:\n\n1. Importação de dados: 52 pessoas travaram ao subir a primeira planilha.\n\n2. Convite da equipe: 31 pessoas não acharam onde adicionar colegas.\n\n3. Preço: 18 pessoas compararam com um concorrente mais barato.\n\nQuase metade escreveu na primeira semana e esperou mais de um dia pela resposta.',
  },
  {
    id: 'm9',
    role: 'user',
    text: 'Então o problema é o começo, não o preço. O que fazemos primeiro?',
  },
  {
    agentId: 'support',
    id: 'm10',
    model: 'atlas-pro',
    role: 'assistant',
    text: 'Sugiro começar pela importação, que concentra a maior parte dos casos.\n\nPosso preparar uma resposta pronta com o modelo de planilha e avisar o time quando um cliente novo tiver dois erros seguidos na importação.',
  },
  {
    id: 'm11',
    role: 'user',
    text: 'Boa. E como eu acompanho se funcionou?',
  },
  {
    agentId: 'data',
    id: 'm12',
    model: 'atlas-pro',
    role: 'assistant',
    text: 'Acompanhe dois números por semana, só com clientes novos do Básico:\n\n1. Quantos concluem a primeira importação em até 24 horas. Hoje são 41%.\n\n2. Quantos cancelam nos primeiros 30 dias. Hoje são 4,7%.\n\nO primeiro número deve reagir em uma semana. O segundo leva pelo menos um mês, então não tire conclusões antes disso.',
  },
]

export const copilotReply = (prompt: string): string =>
  `Entendi: "${prompt}". Separei os pontos principais e posso detalhar qualquer um deles.\n\nSe quiser, anexe um arquivo para eu usar os seus dados na resposta.`

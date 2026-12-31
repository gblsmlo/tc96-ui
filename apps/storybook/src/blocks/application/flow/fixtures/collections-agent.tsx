import type {
  FlowConnection,
  FlowLogEntry,
  FlowStep,
  FlowStepStats,
  FlowStepType,
} from '@tc96/patterns'
import type { ReactNode } from 'react'
import {
  anthropicLogo,
  clickupLogo,
  neonLogo,
  resendLogo,
  stripeLogo,
} from './logos.ts'

export const collectionsStepTypes: FlowStepType[] = [
  {
    group: 'Gatilhos',
    description: 'Começa quando uma fatura vence',
    id: 'invoice',
    kind: 'trigger',
    label: 'Fatura vencida',
  },
  {
    group: 'Dados',
    description: 'Busca o histórico do cliente',
    id: 'customer',
    kind: 'action',
    label: 'Consultar cliente',
  },
  {
    group: 'Modelos',
    description: 'O modelo escolhe o próximo caminho',
    id: 'decide',
    kind: 'condition',
    label: 'Decidir abordagem',
  },
  {
    group: 'Mensagens',
    description: 'Envia um modelo de e-mail',
    id: 'email',
    kind: 'action',
    label: 'Enviar e-mail',
  },
  {
    group: 'Ferramentas',
    description: 'Marca o próximo contato',
    id: 'schedule',
    kind: 'action',
    label: 'Agendar retorno',
  },
]

export const collectionsIcons: Record<string, ReactNode> = {
  customer: <img alt="" className="size-4" draggable={false} src={neonLogo} />,
  decide: (
    <img
      alt=""
      className="size-4 invert dark:invert-0"
      draggable={false}
      src={anthropicLogo}
    />
  ),
  email: (
    <img
      alt=""
      className="size-4 invert dark:invert-0"
      draggable={false}
      src={resendLogo}
    />
  ),
  invoice: <img alt="" className="size-4" draggable={false} src={stripeLogo} />,
  schedule: (
    <img alt="" className="size-4" draggable={false} src={clickupLogo} />
  ),
}

export const collectionsSteps: FlowStep[] = [
  {
    description: 'Webhook de cobrança',
    id: 'invoice',
    name: 'Fatura vencida',
    position: { x: 304, y: 0 },
    run: { metrics: ['0,2s'], status: 'success' },
    type: 'invoice',
  },
  {
    description: 'Histórico de pagamentos',
    id: 'customer',
    name: 'Consultar cliente',
    position: { x: 304, y: 188 },
    run: { metrics: ['0,4s', '120 linhas'], status: 'success' },
    type: 'customer',
  },
  {
    description: 'Escolhe o tom da cobrança',
    id: 'decide',
    name: 'Decidir abordagem',
    position: { x: 304, y: 376 },
    run: { metrics: ['1.842 tokens', 'US$ 0,031'], status: 'success' },
    type: 'decide',
  },
  {
    description: 'Lembrete cordial',
    id: 'reminder',
    name: 'Enviar lembrete',
    position: { x: 0, y: 564 },
    run: { metrics: ['0,6s'], status: 'success' },
    type: 'email',
  },
  {
    description: 'Retorno em três dias',
    id: 'follow-up',
    name: 'Agendar retorno',
    position: { x: 304, y: 564 },
    run: { metrics: ['0,3s'], status: 'success' },
    type: 'schedule',
  },
  {
    description: 'Passa o caso para uma pessoa',
    id: 'dispute',
    name: 'Escalar contestação',
    position: { x: 608, y: 564 },
    run: { status: 'skipped' },
    type: 'email',
  },
]

export const collectionsConnections: FlowConnection[] = [
  {
    id: 'invoice-customer',
    source: 'invoice',
    target: 'customer',
    taken: true,
  },
  { id: 'customer-decide', source: 'customer', target: 'decide', taken: true },
  {
    id: 'decide-reminder',
    label: 'Sem resposta',
    source: 'decide',
    target: 'reminder',
    taken: true,
  },
  {
    id: 'decide-follow-up',
    label: 'Prometeu pagar',
    source: 'decide',
    target: 'follow-up',
    taken: true,
  },
  {
    id: 'decide-dispute',
    label: 'Contestou',
    source: 'decide',
    target: 'dispute',
  },
]

export const collectionsLogs: FlowLogEntry[] = [
  {
    description: 'Aprovado: 1.842 tokens, US$ 0,031',
    id: 'log-1',
    sequence: 1,
    status: 'success',
    stepId: 'decide',
    stepName: 'Decidir abordagem',
  },
  {
    description: 'Aprovado: lembrete enviado',
    id: 'log-2',
    sequence: 2,
    status: 'success',
    stepId: 'reminder',
    stepName: 'Enviar lembrete',
  },
]

export const collectionsStats: Record<string, FlowStepStats> = {
  decide: { completed: 9, entered: 10 },
  reminder: { completed: 6, entered: 6 },
}

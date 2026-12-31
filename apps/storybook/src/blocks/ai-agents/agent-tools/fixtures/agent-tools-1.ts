import {
  CalendarBlankIcon,
  CheckCircleIcon,
  HandPalmIcon,
  ProhibitIcon,
  ReceiptIcon,
  SlackLogoIcon,
} from '@phosphor-icons/react'

export const toolPermissions = [
  { icon: CheckCircleIcon, label: 'Permitir', value: 'allow' },
  { icon: HandPalmIcon, label: 'Perguntar', value: 'ask' },
  { icon: ProhibitIcon, label: 'Bloquear', value: 'block' },
]

export const toolSources = [
  { icon: ReceiptIcon, id: 'finance', name: 'Financeiro' },
  { icon: CalendarBlankIcon, id: 'calendar', name: 'Agenda' },
  { icon: SlackLogoIcon, id: 'slack', name: 'Slack' },
]

interface PermissionTool {
  description: string
  id: string
  lockedReason?: string
  name: string
  permission: string
  sourceId: string
}

export const permissionTools: PermissionTool[] = [
  {
    description: 'Procura cobranças por cliente, valor ou vencimento.',
    id: 'search-invoices',
    name: 'Buscar cobranças',
    permission: 'allow',
    sourceId: 'finance',
  },
  {
    description: 'Cria uma cobrança e envia o boleto ao cliente.',
    id: 'create-invoice',
    name: 'Emitir cobrança',
    permission: 'ask',
    sourceId: 'finance',
  },
  {
    description: 'Devolve ao cliente o valor de uma cobrança paga.',
    id: 'refund-payment',
    lockedReason: 'Bloqueada pela administração para todos os agentes.',
    name: 'Estornar pagamento',
    permission: 'block',
    sourceId: 'finance',
  },
  {
    description: 'Lê os compromissos e os horários livres da equipe.',
    id: 'read-calendar',
    name: 'Consultar agenda',
    permission: 'allow',
    sourceId: 'calendar',
  },
  {
    description: 'Lê o nome e o e-mail de quem participa de um compromisso.',
    id: 'read-guests',
    name: 'Ver participantes',
    permission: 'allow',
    sourceId: 'calendar',
  },
  {
    description: 'Procura mensagens nos canais em que o agente está.',
    id: 'search-messages',
    name: 'Buscar mensagens',
    permission: 'allow',
    sourceId: 'slack',
  },
  {
    description: 'Publica uma mensagem em um canal ou em uma conversa.',
    id: 'send-message',
    name: 'Enviar mensagem',
    permission: 'ask',
    sourceId: 'slack',
  },
]

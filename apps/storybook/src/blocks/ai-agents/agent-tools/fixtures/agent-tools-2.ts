interface ToolHint {
  attention?: boolean
  id: string
  label: string
}

interface InspectedTool {
  description: string
  enabled: boolean
  hints: ToolHint[]
  id: string
  name: string
  parameters: {
    description: string
    name: string
    required?: boolean
    type: string
  }[]
  source: string
}

const readOnly = { id: 'read-only', label: 'Somente leitura' }
const external = { id: 'open-world', label: 'Acessa serviço externo' }
const destructive = { attention: true, id: 'destructive', label: 'Destrutiva' }

export const inspectedTools: InspectedTool[] = [
  {
    description:
      'Procura cobranças do cliente. Use quando a pessoa perguntar por boletos, faturas ou valores em aberto. Devolve no máximo 50 cobranças, da mais recente para a mais antiga.',
    enabled: true,
    hints: [readOnly],
    id: 'search-invoices',
    name: 'search_invoices',
    parameters: [
      {
        description: 'Identificador do cliente no cadastro.',
        name: 'customer_id',
        required: true,
        type: 'string',
      },
      {
        description: 'Situação da cobrança: open, paid ou overdue.',
        name: 'status',
        type: 'enum',
      },
      {
        description: 'Primeiro vencimento a considerar, no formato AAAA-MM-DD.',
        name: 'due_from',
        type: 'date',
      },
      {
        description: 'Quantidade de cobranças a devolver. O padrão é 20.',
        name: 'limit',
        type: 'integer',
      },
    ],
    source: 'Financeiro',
  },
  {
    description:
      'Devolve ao cliente o valor de uma cobrança paga. Use só depois que a pessoa confirmar o valor e o motivo. O estorno não pode ser desfeito.',
    enabled: false,
    hints: [destructive, external],
    id: 'refund-payment',
    name: 'refund_payment',
    parameters: [
      {
        description: 'Identificador da cobrança paga.',
        name: 'invoice_id',
        required: true,
        type: 'string',
      },
      {
        description: 'Valor a devolver, em centavos.',
        name: 'amount',
        required: true,
        type: 'integer',
      },
      {
        description: 'Motivo que aparece no comprovante do cliente.',
        name: 'reason',
        type: 'string',
      },
    ],
    source: 'Financeiro',
  },
  {
    description:
      'Lista os horários livres de uma pessoa da equipe em um período. Use antes de propor uma reunião.',
    enabled: true,
    hints: [readOnly, external],
    id: 'list-free-slots',
    name: 'list_free_slots',
    parameters: [
      {
        description: 'E-mail da pessoa da equipe.',
        name: 'attendee',
        required: true,
        type: 'string',
      },
      {
        description: 'Duração da reunião, em minutos.',
        name: 'duration',
        required: true,
        type: 'integer',
      },
    ],
    source: 'Agenda',
  },
  {
    description:
      'Marca uma reunião e envia o convite aos participantes. Use depois de confirmar o horário com a pessoa.',
    enabled: true,
    hints: [external],
    id: 'create-event',
    name: 'create_event',
    parameters: [
      {
        description: 'Título que aparece no convite.',
        name: 'title',
        required: true,
        type: 'string',
      },
      {
        description: 'Início da reunião, com o fuso horário.',
        name: 'starts_at',
        required: true,
        type: 'datetime',
      },
      {
        description: 'E-mails de quem recebe o convite.',
        name: 'attendees',
        type: 'string[]',
      },
    ],
    source: 'Agenda',
  },
  {
    description:
      'Publica uma mensagem em um canal do Slack. Use para avisar a equipe, nunca para responder ao cliente.',
    enabled: true,
    hints: [external],
    id: 'send-message',
    name: 'send_message',
    parameters: [
      {
        description: 'Nome do canal, sem o sinal de cerquilha.',
        name: 'channel',
        required: true,
        type: 'string',
      },
      {
        description: 'Texto da mensagem.',
        name: 'text',
        required: true,
        type: 'string',
      },
    ],
    source: 'Slack',
  },
  {
    description:
      'Devolve a data e a hora atuais no fuso horário da empresa. Use sempre que a resposta depender do dia de hoje.',
    enabled: true,
    hints: [readOnly],
    id: 'current-time',
    name: 'current_time',
    parameters: [],
    source: 'Plataforma',
  },
]

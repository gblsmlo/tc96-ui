import {
  CalendarBlankIcon,
  EnvelopeSimpleIcon,
  type Icon,
  PhoneIcon,
  RepeatIcon,
} from '@phosphor-icons/react'

export const actionStages: {
  actions: {
    icon: Icon
    id: string
    required: boolean
    title: string
    type: 'call' | 'email' | 'follow-up' | 'meeting'
  }[]
  id: string
  name: string
}[] = [
  {
    actions: [
      {
        icon: PhoneIcon,
        id: 'action-primeiro-contato',
        required: true,
        title: 'Primeiro contato',
        type: 'call',
      },
      {
        icon: EnvelopeSimpleIcon,
        id: 'action-enviar-apresentacao',
        required: false,
        title: 'Enviar apresentação',
        type: 'email',
      },
    ],
    id: 'stage-novo-lead',
    name: 'Novo lead',
  },
  {
    actions: [
      {
        icon: CalendarBlankIcon,
        id: 'action-reuniao-diagnostico',
        required: true,
        title: 'Reunião de diagnóstico',
        type: 'meeting',
      },
      {
        icon: RepeatIcon,
        id: 'action-retorno-financeiro',
        required: false,
        title: 'Retorno do financeiro',
        type: 'follow-up',
      },
    ],
    id: 'stage-qualificacao',
    name: 'Qualificação',
  },
  {
    actions: [],
    id: 'stage-proposta',
    name: 'Proposta',
  },
]

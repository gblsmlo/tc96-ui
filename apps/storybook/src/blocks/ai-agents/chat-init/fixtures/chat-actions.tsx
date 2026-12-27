import {
  CalendarPlusIcon,
  CheckSquareIcon,
  NoteIcon,
  ReceiptIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import type { ChatInit3Action } from '@tc96/blocks/ai-agents/chat-init/chat-init-3'

export const platformActions: ChatInit3Action[] = [
  {
    icon: <ReceiptIcon aria-hidden="true" />,
    id: 'expense',
    label: 'Lançar despesa',
    prompt:
      'Você vai me ajudar a lançar uma despesa. Pergunte o que faltar entre valor, data, categoria e forma de pagamento. Mostre um resumo e só lance depois que eu confirmar.\n\nDespesa: ',
  },
  {
    icon: <CheckSquareIcon aria-hidden="true" />,
    id: 'task',
    label: 'Nova tarefa',
    prompt:
      'Você vai me ajudar a criar uma tarefa. Escreva um título curto que comece com um verbo e pergunte o que faltar entre responsável, prazo e prioridade. Mostre um resumo e só crie depois que eu confirmar.\n\nTarefa: ',
  },
  {
    icon: <CalendarPlusIcon aria-hidden="true" />,
    id: 'event',
    label: 'Novo evento',
    prompt:
      'Você vai me ajudar a marcar um evento. Pergunte o que faltar entre data, horário, duração e participantes, e avise se houver conflito na agenda. Mostre um resumo e só marque depois que eu confirmar.\n\nEvento: ',
  },
  {
    icon: <UserPlusIcon aria-hidden="true" />,
    id: 'contact',
    label: 'Novo contato',
    prompt:
      'Você vai me ajudar a cadastrar um contato. Pergunte o que faltar entre nome, empresa, cargo, e-mail e telefone, e avise se ele já existir. Mostre um resumo e só cadastre depois que eu confirmar.\n\nContato: ',
  },
  {
    icon: <NoteIcon aria-hidden="true" />,
    id: 'note',
    label: 'Nova nota',
    prompt:
      'Você vai me ajudar a escrever uma nota. Organize o que eu disser em um título e tópicos curtos, sem acrescentar informação. Mostre a nota e só salve depois que eu confirmar.\n\nNota: ',
  },
]

import {
  ChatsIcon,
  DatabaseIcon,
  NoteIcon,
  ProhibitIcon,
} from '@phosphor-icons/react'
import type { SettingsValueField } from '@tc96/patterns'

interface MemoryStrategy {
  description: string
  fields: SettingsValueField[]
  icon: typeof NoteIcon
  id: string
  title: string
}

export const memoryStrategies: MemoryStrategy[] = [
  {
    description: 'Cada mensagem é tratada como a primeira.',
    fields: [],
    icon: ProhibitIcon,
    id: 'none',
    title: 'Sem memória',
  },
  {
    description: 'Lembra das últimas mensagens da conversa e esquece o resto.',
    fields: [
      {
        control: 'input',
        description: 'As mais antigas saem quando chega uma nova.',
        id: 'messagesKept',
        inputMode: 'numeric',
        title: 'Mensagens mantidas',
        unit: 'mensagens',
      },
      {
        control: 'switch',
        description: 'O que as ferramentas devolveram conta como mensagem.',
        id: 'toolResults',
        title: 'Incluir resultados de ferramentas',
      },
    ],
    icon: ChatsIcon,
    id: 'recent',
    title: 'Mensagens recentes',
  },
  {
    description: 'Troca o começo da conversa por um resumo quando ela cresce.',
    fields: [
      {
        control: 'select',
        description: 'Um resumo longo guarda mais e custa mais.',
        id: 'summaryLength',
        options: [
          { label: 'Curto', value: 'short' },
          { label: 'Médio', value: 'medium' },
          { label: 'Longo', value: 'long' },
        ],
        title: 'Tamanho do resumo',
      },
      {
        control: 'input',
        description: 'O resumo é refeito a cada tantas mensagens.',
        id: 'summaryEvery',
        inputMode: 'numeric',
        title: 'Resumir a cada',
        unit: 'mensagens',
      },
    ],
    icon: NoteIcon,
    id: 'summary',
    title: 'Resumo da conversa',
  },
  {
    description: 'Guarda fatos e volta a eles em outras conversas.',
    fields: [
      {
        control: 'select',
        description: 'Com quem o agente pode usar o que aprendeu.',
        id: 'scope',
        options: [
          { label: 'Só a mesma pessoa', value: 'person' },
          { label: 'A mesma empresa', value: 'company' },
          { label: 'Todos', value: 'everyone' },
        ],
        title: 'Alcance',
      },
      {
        control: 'select',
        description: 'Depois disso, um fato sem uso é esquecido.',
        id: 'retention',
        options: [
          { label: '30 dias', value: '30' },
          { label: '90 dias', value: '90' },
          { label: '1 ano', value: '365' },
        ],
        title: 'Guardar por',
      },
      {
        control: 'switch',
        description: 'O agente pergunta antes de guardar um fato novo.',
        id: 'confirm',
        title: 'Confirmar antes de salvar',
      },
    ],
    icon: DatabaseIcon,
    id: 'long-term',
    title: 'Memória de longo prazo',
  },
]

export const memorySettings: Record<string, boolean | string> = {
  confirm: true,
  messagesKept: '20',
  retention: '90',
  scope: 'person',
  summaryEvery: '30',
  summaryLength: 'medium',
  toolResults: false,
}

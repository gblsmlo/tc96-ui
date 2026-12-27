import { FileTextIcon, GlobeIcon, LinkSimpleIcon } from '@phosphor-icons/react'
import type {
  ChatConversation1AttachAction,
  ChatConversation1Chip,
  ChatConversation1Model,
} from '@tc96/blocks/ai-agents/chat-conversation/chat-conversation-1'

export const copilotModels: ChatConversation1Model[] = [
  {
    description: 'Respostas mais completas',
    id: 'atlas-pro',
    label: 'Atlas Pro',
  },
  {
    description: 'Mais rápido e barato',
    id: 'atlas-mini',
    label: 'Atlas Mini',
  },
]

export const copilotAttachActions: ChatConversation1AttachAction[] = [
  {
    icon: <FileTextIcon aria-hidden="true" />,
    id: 'file',
    label: 'Arquivo do computador',
  },
  {
    icon: <GlobeIcon aria-hidden="true" />,
    id: 'page',
    label: 'Página atual',
  },
  {
    icon: <LinkSimpleIcon aria-hidden="true" />,
    id: 'link',
    label: 'Link',
  },
]

export const copilotAttachChips: Record<string, ChatConversation1Chip> = {
  file: { id: 'chip-file', kind: 'file', label: 'assinaturas-2026.csv' },
  link: { id: 'chip-link', kind: 'link', label: 'docs.exemplo.com/metricas' },
  page: { id: 'chip-page', kind: 'page', label: 'Painel de receita' },
}

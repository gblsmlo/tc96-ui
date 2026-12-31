import { agents1Texts } from '@tc96/locales/pt-BR/blocks/data/agents'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export type AgentStatus = 'failed' | 'idle' | 'paused' | 'running'

export interface AgentPerson {
  id: string
  imageUrl: string
  label: string
}

export const agentStatuses = ['running', 'idle', 'paused', 'failed'] as const

const agentAppearance = defineStatusAppearance<AgentStatus>({
  failed: 'failed',
  idle: 'idle',
  paused: 'paused',
  running: 'running',
})

export const agentStatusOptions = agentStatuses.map((value) => ({
  ...agentAppearance[value],
  label: agents1Texts.labels.options.status[value],
  value,
}))

const agentPerson = (id: string, label: string): AgentPerson => ({
  id,
  imageUrl: avatarUrl(label),
  label,
})

export const agentPeople = {
  ana: agentPerson('ana', 'Ana Souza'),
  bruno: agentPerson('bruno', 'Bruno Tavares'),
  camila: agentPerson('camila', 'Camila Duarte'),
  diego: agentPerson('diego', 'Diego Farias'),
  helena: agentPerson('helena', 'Helena Prado'),
}

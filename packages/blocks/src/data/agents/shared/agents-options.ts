import { stateLabels } from '@tc96/core/vocabulary'
import type { AgentStatus } from './types'

export const agentStatuses: readonly AgentStatus[] = [
  'running',
  'idle',
  'paused',
  'failed',
]

export const agentStatusLabels = {
  running: stateLabels.running,
  idle: stateLabels.idle,
  paused: stateLabels.paused,
  failed: stateLabels.failed,
} satisfies Record<AgentStatus, string>

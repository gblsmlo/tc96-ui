import type { DataPerson } from '../../shared/properties/types'
import type { AgentBase } from '../shared/types'

/** An agent as `Agents2` offers it to one person. */
export interface MyAgent extends AgentBase {
  /** The instant of the last conversation of the person with the agent, in ISO 8601; `null` before the first one. */
  lastConversationAt: string | null
  pinned: boolean
  /** Who shared the agent with the person; `null` when the person created it. */
  sharedBy: DataPerson | null
}

/** The payload of the `pin` event: the agent and whether it becomes pinned. */
export interface MyAgentPin {
  id: string
  pinned: boolean
}

export type MyAgentsView = 'created' | 'shared'

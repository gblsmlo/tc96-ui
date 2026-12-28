export type AgentStatus = 'failed' | 'idle' | 'paused' | 'running'

/** What every agent of the group carries, whoever lists it. */
export interface AgentBase {
  /** What the agent does, in one sentence. */
  description: string
  id: string
  imageUrl?: string
  /** The name of the language model the agent calls. */
  model: string
  name: string
  /** The agent opens (reports `open`) only when `true`. */
  openable?: boolean
  status: AgentStatus
}

import type { DataPerson } from '../../shared/properties/types'
import type { AgentBase } from '../shared/types'

/** A runtime or a team as an agent names it. */
export interface AgentReference {
  id: string
  label: string
}

/** An agent as `Agents1` lists it. */
export interface Agent extends AgentBase {
  /** The instant of the last run, in ISO 8601; `null` before the first one. */
  lastRunAt: string | null
  owner: DataPerson
  /** The machine or daemon where the agent executes. */
  runtime: AgentReference
  /** Runs that ended well over all runs, from 0 to 1; `null` before the first run. */
  successRate: number | null
  team: AgentReference
}

/** An agent with the fields `agentRowOf` derives, which the conditions of `agents1Definition` read. */
export interface AgentRow extends Agent {
  openable: boolean
  pausable: boolean
}

import type { CollectionCatalogsOf } from '@tc96/patterns/collection/parts'
import type { agents1Definition } from './agents-1-definition'
import type { Agent, AgentRow } from './types'

const uniqueById = <T extends { id: string }>(items: readonly T[]): T[] => [
  ...new Map(items.map((item) => [item.id, item])).values(),
]

/** The options of the Runtime, Owner and Team filters: every one that `agents` names, in order of appearance. Pass every agent, not only the page on screen. */
export function agentCatalogsOf(
  agents: readonly Agent[],
): CollectionCatalogsOf<typeof agents1Definition> {
  return {
    owners: uniqueById(agents.map(({ owner }) => owner)),
    runtimes: uniqueById(agents.map(({ runtime }) => runtime)),
    teams: uniqueById(agents.map(({ team }) => team)),
  }
}

/** The agent with the fields the definition reads: an agent already paused cannot be paused. */
export const agentRowOf = (agent: Agent): AgentRow => ({
  ...agent,
  openable: agent.openable === true,
  pausable: agent.status !== 'paused',
})

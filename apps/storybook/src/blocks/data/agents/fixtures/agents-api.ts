import type { Agent } from '@tc96/blocks/data/agents/agents-1'
import type { MyAgent, MyAgentPin } from '@tc96/blocks/data/agents/agents-2'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { agents1DefinitionPtBr } from './agents-1-definition-texts.ts'
import { agents2DefinitionPtBr } from './agents-2-definition-texts.ts'
import { agents, myAgents } from './agents.ts'

export const agentsResource: CollectionResource<Agent> = {
  definition: agents1DefinitionPtBr,
  fields: {
    agent: 'name',
    lastRun: 'lastRunAt',
    owner: ({ owner }) => owner.id,
    runtime: ({ runtime }) => runtime.id,
    team: ({ team }) => team.id,
  },
  path: '/api/agents',
  records: agents,
  reduce: (stored, { action, ids }) =>
    action === 'pause'
      ? stored.map((agent) =>
          ids?.includes(agent.id) ? { ...agent, status: 'paused' } : agent,
        )
      : undefined,
}

export const myAgentsResource: CollectionResource<MyAgent> = {
  countedViews: ['all', 'created', 'shared'],
  definition: agents2DefinitionPtBr,
  events: ['pin'],
  fields: { recent: 'lastConversationAt' },
  inView: ({ sharedBy }, { view }) =>
    view === null || (view === 'shared') === (sharedBy !== null),
  path: '/api/agents/mine',
  records: myAgents,
  reduce: (stored, { event, payload }) => {
    if (event !== 'pin') return undefined
    const { id, pinned } = payload as MyAgentPin
    return stored.map((agent) =>
      agent.id === id ? { ...agent, pinned } : agent,
    )
  },
  sticky: ({ pinned }) => pinned,
}

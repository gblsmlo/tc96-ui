import type { Agent } from '@tc96/blocks/data/agents/agents-1'
import type { MyAgent } from '@tc96/blocks/data/agents/agents-2'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { agents, myAgents } from './agents.ts'
import { agents1Definition } from '@tc96/blocks/data/agents/agents-1'
import { withTexts } from '@tc96/core/texts'
import {
  agents1Texts,
  agents2Texts,
} from '@tc96/locales/pt-BR/blocks/data/agents'
import { agents2Definition } from '@tc96/blocks/data/agents/agents-2'

export const agentsResource: CollectionResource<Agent> = {
  definition: withTexts(agents1Definition, agents1Texts),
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
  definition: withTexts(agents2Definition, agents2Texts),
  fields: { recent: 'lastConversationAt' },
  inView: ({ sharedBy }, { view }) =>
    view === null || (view === 'shared') === (sharedBy !== null),
  path: '/api/agents/mine',
  records: myAgents,
}

import type { Runtime } from '@tc96/blocks/data/runtimes/runtimes-1'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { runtimes1DefinitionPtBr } from './runtimes-1-definition-texts.ts'
import { runtimes } from './runtimes.ts'

export const runtimesResource: CollectionResource<Runtime> = {
  definition: runtimes1DefinitionPtBr,
  fields: {
    heartbeat: 'heartbeatAt',
    tasks: ({ concurrency, runningTasks }) => runningTasks / (concurrency || 1),
  },
  path: '/api/runtimes',
  records: runtimes,
  reduce: (records, { action, ids }) =>
    action === 'remove'
      ? records.filter(({ id }) => !ids?.includes(id))
      : undefined,
}

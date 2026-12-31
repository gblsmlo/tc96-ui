import type { Runtime } from '@tc96/blocks/data/runtimes/runtimes-1'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { runtimes } from './runtimes.ts'
import { runtimes1Definition } from '@tc96/blocks/data/runtimes/runtimes-1'
import { withTexts } from '@tc96/core/texts'
import { runtimes1Texts } from '@tc96/locales/pt-BR/blocks/data/runtimes'

export const runtimesResource: CollectionResource<Runtime> = {
  definition: withTexts(runtimes1Definition, runtimes1Texts),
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

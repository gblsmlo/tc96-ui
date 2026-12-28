import type { StoryContext } from '@storybook/react-vite'
import { waitFor } from 'storybook/test'
import {
  type RecordActivitySeed,
  recordActivityHandlers,
} from './record-activity-api.ts'

/** A story whose record reads its activity from the mocked server, seeded with `seed`. */
export const recordActivityStory = (
  record: string,
  seed: RecordActivitySeed,
) => ({
  // axe runs after this hook: without the wait it reads the skeleton, not the record.
  afterEach: ({ canvasElement }: Pick<StoryContext, 'canvasElement'>) =>
    waitFor(() => {
      if (canvasElement.querySelector('[aria-busy="true"]'))
        throw new Error('The record is still loading')
    }),
  beforeEach: ({ msw }: Pick<StoryContext, 'msw'>) => {
    msw.use(...recordActivityHandlers(record, seed))
  },
  tags: ['msw'],
})

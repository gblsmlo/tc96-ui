import type { StoryContext } from '@storybook/react-vite'
import { waitFor } from 'storybook/test'
import { collectionHandlers } from './collection-api.ts'
import type {
  CollectionRecord,
  CollectionResource,
} from './collection-resource.ts'

/** A story whose block talks to the mocked server of `resource`. */
export const storedStory = <TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
) => ({
  // axe runs after this hook: without the wait it reads the skeleton, not the records.
  afterEach: ({ canvasElement }: Pick<StoryContext, 'canvasElement'>) =>
    waitFor(
      () => {
        if (canvasElement.querySelector('output[aria-busy="true"]'))
          throw new Error('The records are still loading')
      },
      { timeout: 5000 },
    ),
  beforeEach: ({ msw }: Pick<StoryContext, 'msw'>) => {
    msw.use(...collectionHandlers(resource))
  },
  tags: ['msw'],
})

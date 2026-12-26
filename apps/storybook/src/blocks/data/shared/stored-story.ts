import type { CollectionState } from '@tc96/patterns/collection/core'
import type { StoryContext } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { clearMockTables } from '../../../mocks/database.ts'
import { collectionHandlers, collectionPath } from './collection-api.ts'
import type {
  CollectionRecord,
  CollectionResource,
} from './collection-resource.ts'
import { collectionDraftKey } from './collection-storage.ts'

type StoryServer = Pick<StoryContext, 'msw'>

const testLatency = 100

/** Waits for the answer of the mocked server, whatever the records are: a person may have changed them on an earlier visit. */
export const expectLoaded = (
  canvasElement: HTMLElement,
  errorTitle?: unknown,
) =>
  waitFor(
    () => {
      expect(
        canvasElement.querySelector('table, [role="region"], article, li'),
      ).not.toBeNull()
      expect(canvasElement.querySelector('output[aria-busy="true"]')).toBeNull()
      if (typeof errorTitle === 'string')
        expect(canvasElement).not.toHaveTextContent(errorTitle)
    },
    { timeout: 5000 },
  )

/** A story whose block talks to the mocked server of `resource`. */
export const storedStory = <TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
) => ({
  beforeEach: ({ msw }: StoryServer) => {
    msw.use(...collectionHandlers(resource))
  },
  play: async ({ canvasElement }: Pick<StoryContext, 'canvasElement'>) => {
    await expectLoaded(canvasElement, resource.definition.texts?.errorTitle)
  },
  tags: ['msw'],
})

/** A test over a mocked server with nothing stored, opened on `state`. */
export const freshStory = <TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
  state?: Partial<CollectionState>,
) => ({
  beforeEach: async ({ msw }: StoryServer) => {
    await clearMockTables([
      resource.path,
      collectionPath(resource.definition.key),
    ])
    const draft = collectionDraftKey(resource.definition)
    localStorage.removeItem(draft)
    if (state)
      localStorage.setItem(
        draft,
        JSON.stringify({ value: { savedViewId: null, state }, version: 1 }),
      )
    msw.use(...collectionHandlers(resource, testLatency))
  },
  tags: ['msw', '!dev', '!autodocs'],
})

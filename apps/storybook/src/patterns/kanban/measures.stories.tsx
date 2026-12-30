import { KanbanView } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { LOAD_DELAY, loadingStory } from '../../mocks/mocked-records.ts'
import { initialDeals } from '../collection/fixtures/deals'
import { boardColumns } from './kanban-data.ts'
import { KanbanCanvas } from './kanban-fixtures.tsx'
import {
  boardPath,
  DealColumn,
  dealPath,
  LoadingKanban,
} from './kanban-harness.tsx'

const meta = preview.meta({
  component: KanbanView,
  decorators: [KanbanCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Kanban/Measures',
})

const cardHeight = (canvasElement: HTMLElement) => {
  const card = [
    ...canvasElement.querySelectorAll('[data-pattern="kanban-card"]'),
  ].find((element) => element.getBoundingClientRect().width > 0)
  if (!card) throw new Error('No card is visible.')
  return card.getBoundingClientRect().height
}

const loaded = { timeout: LOAD_DELAY * 2 }

export const LoadingCardHasTheHeightOfTheCard = meta.story({
  ...loadingStory(boardPath, boardColumns),
  render: () => <LoadingKanban />,
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.queryAllByRole('article')).toHaveLength(0)
    const skeletonHeight = cardHeight(canvasElement)

    await canvas.findAllByRole('article', undefined, loaded)
    await expect(cardHeight(canvasElement)).toBe(skeletonHeight)
  },
})

export const LoadingAnatomyFollowsATallerCard = meta.story({
  ...loadingStory(dealPath, initialDeals.slice(0, 1)),
  render: () => <DealColumn loadsFirst onOpen={() => undefined} />,
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.queryAllByRole('article')).toHaveLength(0)
    const skeletonHeight = cardHeight(canvasElement)

    await canvas.findByRole('article', undefined, loaded)
    await expect(cardHeight(canvasElement)).toBe(skeletonHeight)
  },
})

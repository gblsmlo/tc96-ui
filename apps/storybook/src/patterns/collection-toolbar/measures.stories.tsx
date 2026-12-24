import { CollectionToolbar } from '@tc96/patterns'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { collectionToolbarPtBr } from '../../vocabulary/pt-br/patterns/collection.ts'
import { CollectionToolbarCanvas } from './collection-toolbar-fixtures.tsx'

const meta = preview.meta({
  args: {
    ...collectionToolbarPtBr,
    right: <ToolbarButton>Exportar</ToolbarButton>,
  },
  component: CollectionToolbar,
  decorators: [CollectionToolbarCanvas],
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/CollectionToolbar/Measures',
})

const box = (element: Element) => element.getBoundingClientRect()

const middleOf = (element: Element) =>
  box(element).left + box(element).width / 2

export const RightSlotEndsAtTheEdgeOfTheBar = meta.story({
  play: async ({ canvas }) => {
    await expect(
      box(canvas.getByRole('button', { name: 'Exportar' })).right,
    ).toBeCloseTo(box(canvas.getByRole('toolbar')).right, 0)
  },
})

export const CenterStaysAtTheMidpointBesideAWideLeft = meta.story({
  args: {
    center: <ToolbarButton>Período</ToolbarButton>,
    left: <ToolbarButton className="w-60">Contexto</ToolbarButton>,
  },
  play: async ({ canvas }) => {
    await expect(
      middleOf(canvas.getByRole('button', { name: 'Período' })),
    ).toBeCloseTo(middleOf(canvas.getByRole('toolbar')), 0)
  },
})

export const CenterStaysAtTheMidpointWithoutALeft = meta.story({
  args: { center: <ToolbarButton>Período</ToolbarButton> },
  play: async ({ canvas }) => {
    await expect(
      middleOf(canvas.getByRole('button', { name: 'Período' })),
    ).toBeCloseTo(middleOf(canvas.getByRole('toolbar')), 0)
  },
})

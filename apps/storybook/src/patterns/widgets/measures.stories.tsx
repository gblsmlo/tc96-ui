import { Widget } from '@tc96/patterns'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { WidgetCanvas } from './widgets-fixtures.tsx'
import { widgetArgs } from './widget-fixtures.tsx'

const meta = preview.meta({
  args: { ...widgetArgs, onActionSelect: fn() },
  component: Widget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Widget/Measures',
})

const bodyInset = (canvasElement: HTMLElement): number => {
  const panel = canvasElement.querySelector('[data-slot="card-panel"]')
  const body = panel?.firstElementChild
  if (!panel || !body) throw new Error('The widget has no body')
  return body.getBoundingClientRect().left - panel.getBoundingClientRect().left
}

export const CompactKeeps16PixelsBesideItsBody = meta.story({
  args: { density: 'compact' },
  play: async ({ canvasElement }) => {
    await expect(bodyInset(canvasElement)).toBeCloseTo(16, 0)
  },
})

export const MediumKeeps20PixelsBesideItsBody = meta.story({
  args: { density: 'medium' },
  play: async ({ canvasElement }) => {
    await expect(bodyInset(canvasElement)).toBeCloseTo(20, 0)
  },
})

export const ComfortableKeeps24PixelsBesideItsBody = meta.story({
  play: async ({ canvasElement }) => {
    await expect(bodyInset(canvasElement)).toBeCloseTo(24, 0)
  },
})

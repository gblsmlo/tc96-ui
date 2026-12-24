import { MarketShareWidget } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { marketShareWidgetArgs } from './market-share-widget-fixtures.tsx'

const meta = preview.meta({
  args: {
    ...marketShareWidgetArgs,
    segments: [
      { change: 0.0044, id: 'btc', label: 'Bitcoin', value: 98 },
      { change: 0.0102, id: 'other', label: 'Others', value: 2 },
    ],
  },
  component: MarketShareWidget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Widgets/Finance/MarketShareWidget/Measures',
})

export const NarrowSegmentGrowsToFitItsChange = meta.story({
  play: async ({ canvasElement }) => {
    const segments = canvasElement.querySelectorAll(
      '[data-slot="share-bar-segment"]',
    )
    const change = segments[1]?.querySelector('[data-slot="trend-indicator"]')
    await expect(change?.getBoundingClientRect().right).toBeLessThanOrEqual(
      segments[1]?.getBoundingClientRect().right ?? 0,
    )
  },
})

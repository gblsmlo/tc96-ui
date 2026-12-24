import { DealsWidget } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { dealsWidgetArgs } from './deals-widget-fixtures.tsx'

const longName = 'Migration of the whole customer base to the new platform'

const meta = preview.meta({
  args: {
    ...dealsWidgetArgs,
    deals: dealsWidgetArgs.deals.map((deal) => ({ ...deal, name: longName })),
  },
  component: DealsWidget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Widgets/CRM/DealsWidget/Measures',
})

export const LongNameIsCutBeforeTheValue = meta.story({
  play: async ({ canvas }) => {
    const [name] = canvas.getAllByText(longName)
    const value = canvas.getByText('$48,000.00')
    await expect(name?.scrollWidth).toBeGreaterThan(name?.clientWidth ?? 0)
    await expect(name?.getBoundingClientRect().right).toBeLessThanOrEqual(
      value.getBoundingClientRect().left,
    )
  },
})

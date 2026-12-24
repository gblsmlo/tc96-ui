import { DealsWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { dealsWidgetArgs } from './deals-widget-fixtures.tsx'

const meta = preview.meta({
  args: dealsWidgetArgs,
  component: DealsWidget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/CRM/DealsWidget/States',
})

/** No deal to show: `emptyLabel` takes the place of the list. */
export const Empty = meta.story({ args: { deals: [] } })

import { DealList, DealListItem, DealsWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { dealsWidgetArgs } from './deals-widget-fixtures.tsx'

const meta = preview.meta({
  args: dealsWidgetArgs,
  component: DealsWidget,
  decorators: [WidgetCanvas],
  subcomponents: { DealList, DealListItem },
  tags: ['autodocs'],
  title: 'Patterns/Widgets/CRM/DealsWidget',
})

export const Default = meta.story()

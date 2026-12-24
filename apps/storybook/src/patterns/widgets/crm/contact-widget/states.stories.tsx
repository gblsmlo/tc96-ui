import { ContactWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { contactWidgetArgs } from './contact-widget-fixtures.tsx'

const meta = preview.meta({
  args: contactWidgetArgs,
  component: ContactWidget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/CRM/ContactWidget/States',
})

/** No activity with this contact yet: `emptyLabel` takes the place of the list. */
export const Empty = meta.story({ args: { entries: [] } })

import { Calendar } from '@tc96/primitives/calendar'
import preview from '../../../.storybook/preview'
import { ComposedCalendar } from './calendar-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  render: (args) => <ComposedCalendar {...args} />,
})

export const Default = meta.story({})

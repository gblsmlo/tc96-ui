import { Calendar } from '@tc96/primitives/calendar'
import preview from '../../../.storybook/preview'
import { ComposedCalendar } from './calendar-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Calendar/Variants',
  component: Calendar,
  tags: ['!autodocs'],
  render: (args) => <ComposedCalendar {...args} />,
})

/** For a calendar that sits next to round controls, such as time slots or avatars. */
export const Circle = meta.story({ args: { dayShape: 'circle' } })

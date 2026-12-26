import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Calendar1,
  type Calendar1Props,
  calendarWindow,
} from '@tc96/blocks/data/calendar/calendar-1'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import {
  calendarAnchor,
  calendarNow,
  calendarTimeZone,
  entries,
  entriesBetween,
  owners,
} from './fixtures/calendar-1.ts'
import { calendarResource } from './fixtures/calendar-api.ts'
import { CalendarScreen } from './fixtures/calendar-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'

const { from, to } = calendarWindow(calendarAnchor, 'week', calendarTimeZone)

const meta = {
  args: {
    anchor: calendarAnchor,
    now: calendarNow,
    onAction: fn(),
    onAnchorChange: fn(),
    onPeriodChange: fn(),
    onStateChange: fn(),
    owners,
    period: 'week',
    records: entriesBetween(entries, from, to),
    timeZone: calendarTimeZone,
  },
  component: metaComponent<Calendar1Props>(Calendar1),
  decorators: [
    (Story) => (
      <div className="flex h-[40rem] flex-col">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Calendar',
} satisfies Meta<Calendar1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  ...storedStory(calendarResource),
  name: 'Calendar1',
  render: (args) => <CalendarScreen {...args} />,
}

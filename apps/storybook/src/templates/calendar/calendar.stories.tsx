import type { Meta, StoryObj } from '@storybook/react-vite'
import { appShellDocs, withAppShell } from '../fixtures/app-shell'
import { CalendarTemplate } from './calendar-template'

const meta = {
  component: CalendarTemplate,
  decorators: [
    withAppShell({
      breadcrumbs: [{ label: 'Agenda' }],
      href: '/calendar',
      scrollArea: false,
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'A calendar page: the `Calendar1` data block (`Blocks/Data/Calendar`), a definition on `Collection`, with its period, anchor and reschedule kept in the page. It renders inside `AppShellCollapsibleSidebar` (`Blocks/Application/App Shell`) with `scrollArea={false}`, so the shell adds no scroll area and the collection body is the only part that scrolls; the Code panel shows only the page, which goes in the `children` of the shell.',
      },
      story: appShellDocs,
    },
    layout: 'fullscreen',
  },
  title: 'Templates/Calendar',
} satisfies Meta<typeof CalendarTemplate>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Month: Story = {
  args: { defaultPeriod: 'month' },
}

export const Loading: Story = {
  args: { loading: true },
}

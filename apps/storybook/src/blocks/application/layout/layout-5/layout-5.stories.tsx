import type { Meta, StoryObj } from '@storybook/react-vite'
import { Layout5 } from '@tc96/ui/blocks/application/layout/layout-5'
import { withAppShell } from '../../../../templates/fixtures/app-shell'
import {
  TaskBody,
  TaskDocumentsCard,
  TaskHeader,
  TaskProperties,
  TaskSubtasks,
  taskBreadcrumbs,
} from '../fixtures/single-page.tsx'

const meta = {
  args: {
    bodyBottom: <TaskSubtasks />,
    children: <TaskBody />,
    header: (
      <div className="flex flex-col gap-4">
        <TaskHeader />
        <TaskProperties />
      </div>
    ),
    sidebar: <TaskDocumentsCard />,
  },
  component: Layout5,
  decorators: [
    withAppShell({
      breadcrumbs: taskBreadcrumbs,
      href: '/inbox',
      padded: false,
      scrollArea: false,
    }),
  ],
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Layout/Layout5',
} satisfies Meta<typeof Layout5>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Layout5',
}

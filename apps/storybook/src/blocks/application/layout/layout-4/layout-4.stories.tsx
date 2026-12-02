import type { Meta, StoryObj } from '@storybook/react-vite'
import { Layout4 } from '@tc96/ui/blocks/application/layout/layout-4'
import { withAppShell } from '../../../../templates/fixtures/app-shell'
import {
  TaskBody,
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
  },
  component: Layout4,
  decorators: [
    withAppShell({
      breadcrumbs: taskBreadcrumbs,
      href: '/inbox',
      padded: false,
      scrollArea: false,
    }),
  ],
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Layout/Layout4',
} satisfies Meta<typeof Layout4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Layout4',
}

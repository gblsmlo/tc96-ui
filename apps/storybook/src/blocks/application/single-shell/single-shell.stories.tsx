import type { Meta, StoryObj } from '@storybook/react-vite'
import { SingleShell1 } from '@tc96/ui/blocks/application/single-shell/single-shell-1'
import { Separator } from '@tc96/ui/separator'
import { withAppShell } from '../../../templates/fixtures/app-shell'
import {
  TaskActivity,
  TaskBody,
  TaskChecklist,
  TaskDocumentsCard,
  TaskHeader,
  TaskProperties,
  taskBreadcrumbs,
} from '../layout/fixtures/single-page.tsx'

const meta = {
  args: {
    children: (
      <>
        <TaskBody />
        <div className="pt-4">
          <TaskChecklist />
        </div>
        <Separator />
        <TaskActivity />
      </>
    ),
    header: (
      <>
        <TaskHeader />
        <TaskProperties />
      </>
    ),
    sidebar: <TaskDocumentsCard />,
  },
  component: SingleShell1,
  decorators: [
    withAppShell({
      breadcrumbs: taskBreadcrumbs,
      href: '/inbox',
      padded: false,
    }),
  ],
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Single Shell',
} satisfies Meta<typeof SingleShell1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Task',
}

export const HeaderAcrossSidebar: Story = {
  args: { headerSpan: 'full' },
}

export const SidebarOnTheLeft: Story = {
  args: { sidebarSide: 'left' },
}

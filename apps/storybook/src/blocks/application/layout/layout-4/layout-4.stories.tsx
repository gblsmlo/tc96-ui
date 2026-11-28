import type { Meta, StoryObj } from '@storybook/react-vite'
import { Layout4 as Layout4Block } from '@tc96/ui/blocks/application/layout/layout-4'
import { withAppShell } from '../../../../templates/fixtures/app-shell'
import {
  TaskBody,
  TaskHeader,
  TaskProperties,
  TaskSubtasks,
  taskBreadcrumbs,
} from '../fixtures/single-page.tsx'

function TaskPage() {
  return (
    <Layout4Block
      bodyBottom={<TaskSubtasks />}
      header={
        <div className="flex flex-col gap-4">
          <TaskHeader />
          <TaskProperties />
        </div>
      }
    >
      <TaskBody />
    </Layout4Block>
  )
}

const meta = {
  component: TaskPage,
  decorators: [
    withAppShell({
      breadcrumbs: taskBreadcrumbs,
      href: '/inbox',
      padded: false,
      scrollArea: false,
    }),
  ],
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Layout/Layout4',
} satisfies Meta<typeof TaskPage>

export default meta

type Story = StoryObj<typeof meta>

export const Layout4: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The single page of one record, without a sidebar: a `ScrollArea` that fills the content of `AppShell1`, and a centered container (`max-w-3xl`, `p-4`) that stacks `header` (the title, the description and `RecordProperties2`), the `children` as the body (the task text), `bodyBottom` (`pt-4`, here the subtasks as a `Checklist` with `variant="trigger"`, which shows only the secondary add button while there is no subtask and the group once there is one) and `footer`, left out here. `bodyBottom` and `footer` are optional and render only when passed. The layout owns the scroll and the padding, so the shell runs with `scrollArea={false}` and `padded={false}`.',
      },
    },
  },
}

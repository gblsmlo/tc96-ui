import type { Meta, StoryObj } from '@storybook/react-vite'
import { Layout5 as Layout5Block } from '@tc96/ui/blocks/application/layout/layout-5'
import { withAppShell } from '../../../../templates/fixtures/app-shell'
import {
  TaskBody,
  TaskDocumentsCard,
  TaskHeader,
  TaskProperties,
  TaskSubtasks,
  taskBreadcrumbs,
} from '../fixtures/single-page.tsx'

function TaskPage() {
  return (
    <Layout5Block
      bodyBottom={<TaskSubtasks />}
      header={
        <div className="flex flex-col gap-4">
          <TaskHeader />
          <TaskProperties />
        </div>
      }
      sidebar={<TaskDocumentsCard />}
    >
      <TaskBody />
    </Layout5Block>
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
  title: 'Blocks/Application/Layout/Layout5',
} satisfies Meta<typeof TaskPage>

export default meta

type Story = StoryObj<typeof meta>

export const Layout5: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The single page of one record with a sidebar: the `ScrollArea` and the container of `Layout4`, wider (`max-w-6xl`), holding the main column (`header` with the title, the description and `RecordProperties2`, as in `Layout4`, the `children` as the body, and `bodyBottom` with the subtasks `Checklist` of `Layout4`; `footer` is optional and left out here) and a `sidebar` of 20rem with Documento as a `RecordGroup` with `variant="card"`. The sidebar sits beside the main column from a `@4xl` container (the width of the shell content, not the viewport) and below it under that width. The shell runs with `scrollArea={false}` and `padded={false}`.',
      },
    },
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { SingleShell1 } from '@tc96/blocks/application/single-shell/single-shell-1'
import { Checklist, type ChecklistItem } from '@tc96/patterns'
import { Separator } from '@tc96/primitives/separator'
import { useState } from 'react'
import { expect, waitFor } from 'storybook/test'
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

const completeItems: readonly ChecklistItem[] = [
  { completed: false, id: 'item-1', title: 'Reunir os extratos' },
  { completed: true, id: 'item-2', title: 'Redigir a peça de defesa' },
]

function CompleteChecklist() {
  const [items, setItems] = useState(completeItems)
  const [newItemTitle, setNewItemTitle] = useState('')

  return (
    <Checklist
      ariaLabel="Subtarefas"
      items={items}
      locale="pt-BR"
      newItemTitle={newItemTitle}
      onCreate={() => undefined}
      onItemCompletionChange={(id, completed) =>
        setItems((current) =>
          current.map((item) =>
            item.id === id ? { ...item, completed } : item,
          ),
        )
      }
      onItemMove={() => undefined}
      onItemRename={() => undefined}
      onNewItemTitleChange={setNewItemTitle}
      title="Subtarefas"
      variant="complete"
    />
  )
}

export const CompleteChecklistWithoutHorizontalScroll: Story = {
  args: {
    children: (
      <>
        <TaskBody />
        <CompleteChecklist />
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector(
      '[data-slot="page-frame-content"] [data-slot="scroll-area-viewport"]',
    ) as HTMLElement
    const title = canvasElement.querySelector('h1') as HTMLElement
    const row = await waitFor(() => {
      const found = canvasElement.querySelector('[data-slot="checklist-item"]')
      if (!found) throw new Error('checklist row not rendered')
      return found as HTMLElement
    })
    const checkbox = row.querySelector('[role="checkbox"]') as HTMLElement

    await expect(viewport.scrollWidth).toBeLessThanOrEqual(viewport.clientWidth)
    await expect(
      Math.abs(
        checkbox.getBoundingClientRect().left -
          title.getBoundingClientRect().left,
      ),
    ).toBeLessThan(1)
  },
  tags: ['!dev', '!autodocs'],
}

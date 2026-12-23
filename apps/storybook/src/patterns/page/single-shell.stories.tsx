import { ChecklistGroup, type ChecklistItem, SingleShell } from '@tc96/patterns'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { expect, waitFor } from 'storybook/test'
import {
  TaskActivity,
  TaskBody,
  TaskChecklist,
  TaskDocumentsCard,
  TaskHeader,
  TaskProperties,
} from './fixtures/single-task.tsx'
import preview from '../../../.storybook/preview'
import { checklistGroupPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'

const meta = preview.meta({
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
  argTypes: {
    children: { control: false },
    footer: { control: false },
    header: { control: false },
    sidebar: { control: false },
  },
  component: SingleShell,
  decorators: [
    (Story) => (
      <main className="flex h-dvh flex-col">
        <ScrollArea className="min-h-0 flex-1">
          <Story />
        </ScrollArea>
      </main>
    ),
  ],
  parameters: {
    docs: { story: { height: '36rem', inline: false } },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Patterns/SingleShell',
})

const box = (root: HTMLElement, slot: string) =>
  (
    root.querySelector(`[data-slot="${slot}"]`) as HTMLElement
  ).getBoundingClientRect()

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    const header = box(canvasElement, 'page-frame-header')
    const body = box(canvasElement, 'page-frame-content')
    const sidebar = box(canvasElement, 'page-frame-sidebar')

    await expect(sidebar.top).toBe(header.top)
    await expect(header.right).toBeLessThanOrEqual(sidebar.left)
    await expect(body.right).toBeLessThanOrEqual(sidebar.left)
    await expect(header.bottom).toBeLessThanOrEqual(body.top)
    await expect(
      canvasElement.querySelector('[data-slot="page-frame-footer"]'),
    ).toBeNull()
  },
})

export const HeaderAcrossSidebar = meta.story({
  args: { headerSpan: 'full' },
  play: async ({ canvasElement }) => {
    const header = box(canvasElement, 'page-frame-header')
    const body = box(canvasElement, 'page-frame-content')
    const sidebar = box(canvasElement, 'page-frame-sidebar')

    await expect(header.bottom).toBeLessThanOrEqual(sidebar.top)
    await expect(header.left).toBe(body.left)
    await expect(header.right).toBe(sidebar.right)
  },
})

export const SidebarOnTheLeft = meta.story({
  args: { sidebarSide: 'left' },
  play: async ({ canvasElement }) => {
    const header = box(canvasElement, 'page-frame-header')
    const body = box(canvasElement, 'page-frame-content')
    const sidebar = box(canvasElement, 'page-frame-sidebar')

    await expect(sidebar.right).toBeLessThanOrEqual(body.left)
    await expect(sidebar.right).toBeLessThanOrEqual(header.left)
    await expect(sidebar.top).toBe(header.top)
  },
})

export const WithoutSidebar = meta.story({
  args: { sidebar: undefined },
  play: async ({ canvasElement }) => {
    const frame = box(canvasElement, 'page-frame')
    const header = box(canvasElement, 'page-frame-header')
    const body = box(canvasElement, 'page-frame-content')

    await expect(
      canvasElement.querySelector('[data-slot="page-frame-sidebar"]'),
    ).toBeNull()
    await expect(body.width).toBe(frame.width)
    await expect(header.width).toBe(frame.width)
  },
})

export const WithFooter = meta.story({
  args: {
    footer: (
      <Text foreground="muted" render={<p />} size="sm">
        Atualizado em 06/12 por Marina Alves.
      </Text>
    ),
  },
  play: async ({ canvasElement }) => {
    const frame = box(canvasElement, 'page-frame')
    const body = box(canvasElement, 'page-frame-content')
    const sidebar = box(canvasElement, 'page-frame-sidebar')
    const footer = box(canvasElement, 'page-frame-footer')

    await expect(body.bottom).toBeLessThanOrEqual(footer.top)
    await expect(sidebar.bottom).toBeLessThanOrEqual(footer.top)
    await expect(footer.width).toBe(frame.width)
    await expect(footer.bottom).toBe(frame.bottom)
  },
})

const completeItems: readonly ChecklistItem[] = [
  { completed: false, id: 'item-1', title: 'Reunir os extratos' },
  { completed: true, id: 'item-2', title: 'Redigir a peça de defesa' },
]

function CompleteChecklist() {
  const [items, setItems] = useState(completeItems)
  const [newItemTitle, setNewItemTitle] = useState('')

  return (
    <ChecklistGroup
      {...checklistGroupPtBr}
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
    />
  )
}

export const CompleteChecklistWithoutHorizontalScroll = meta.story({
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
})

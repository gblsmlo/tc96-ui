import type { Meta, StoryObj } from '@storybook/react-vite'
import { ListCanvas } from './list-view-canvas.tsx'
import {
  defaultListArgs,
  type ListControls,
  listControlArgs,
} from './list-view-controls.ts'
import { PlaygroundList } from './list-view-playground.tsx'

const taskArgs: ListControls = {
  ...listControlArgs,
  emptyGroupLabel: 'Nenhuma tarefa neste grupo.',
  emptyMessage: 'Nenhuma tarefa para exibir.',
}

const meta = {
  decorators: [ListCanvas],
  parameters: { controls: { disable: true } },
  tags: ['!autodocs'],
  title: 'Patterns/ListView/States',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Loading: Story = {
  render: () => <PlaygroundList {...defaultListArgs} loading />,
}

export const Empty: Story = {
  render: () => <PlaygroundList {...taskArgs} empty />,
}

export const CollapseEmptyGroups: Story = {
  render: () => <PlaygroundList {...taskArgs} collapseEmptyGroups />,
}

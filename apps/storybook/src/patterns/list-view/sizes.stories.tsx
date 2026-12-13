import type { Meta, StoryObj } from '@storybook/react-vite'
import { ListCanvas } from './list-view-canvas.tsx'
import { type ListControls, listControlArgs } from './list-view-controls.ts'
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
  title: 'Patterns/ListView/Sizes',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Medium: Story = {
  render: () => <PlaygroundList {...taskArgs} density="medium" />,
}

export const Compact: Story = {
  render: () => <PlaygroundList {...taskArgs} density="compact" />,
}

export const Comfortable: Story = {
  render: () => <PlaygroundList {...taskArgs} density="comfortable" />,
}

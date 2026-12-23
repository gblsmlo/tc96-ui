import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  type CollectionRecords,
  ListRow,
  ListRowTitle,
  ListView,
} from '@tc96/patterns'
import { expect, within } from 'storybook/test'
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

interface Appointment {
  day: string
  id: string
}

const appointments: CollectionRecords<Appointment> = {
  getKey: (record) => record.id,
  getLabel: (record) => record.id,
  groupings: [
    {
      getGroupId: (record) => record.day,
      id: 'day',
      label: 'Dia',
      options: [],
    },
  ],
  records: [],
}

function ListWithoutGroups({ loading = false }: { loading?: boolean }) {
  return (
    <ListView<Appointment>
      collection={appointments}
      emptyMessage="Nenhum compromisso neste período."
      grouping="day"
      loading={loading}
      loadingCount={3}
      loadingLabel="Carregando compromisso"
      renderRecord={(record) => (
        <ListRow>
          <ListRowTitle>{record.id}</ListRowTitle>
        </ListRow>
      )}
    />
  )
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

export const EmptyWithoutGroups: Story = {
  render: () => <ListWithoutGroups />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByText('Nenhum compromisso neste período.'),
    ).toBeVisible()
  },
}

export const LoadingWithoutGroups: Story = {
  render: () => <ListWithoutGroups loading />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getAllByRole('status', {
        name: 'Carregando compromisso',
      }),
    ).toHaveLength(3)
  },
}

export const CollapseEmptyGroups: Story = {
  render: () => <PlaygroundList {...taskArgs} collapseEmptyGroups />,
}

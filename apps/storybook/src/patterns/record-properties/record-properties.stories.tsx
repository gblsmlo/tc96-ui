import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordProperties } from '@tc96/patterns'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  taskDisplayLabels,
  taskPropertiesLabels,
  taskPropertiesOptions,
  taskPropertiesSchema,
  taskPropertiesValue,
} from './fixtures/task-properties.tsx'
import { statusLabels } from '../../vocabulary/pt-br/vocabulary.ts'

const meta = {
  args: {
    ariaLabel: 'Propriedades da tarefa',
    displayLabels: taskDisplayLabels,
    labels: taskPropertiesLabels,
    onValueChange: fn(),
    options: taskPropertiesOptions,
    schema: taskPropertiesSchema,
    value: taskPropertiesValue,
  },
  component: RecordProperties,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Patterns/RecordProperties',
} satisfies Meta<typeof RecordProperties<typeof taskPropertiesSchema>>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
}

export const Badge: Story = {
  args: { variant: 'badge' },
}

export const ReadOnly: Story = {
  args: { readOnly: true },
}

export const ChangeEmitsTheWholeValue: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('combobox', { name: /Status/ }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: statusLabels.done }),
    )
    await expect(args.onValueChange).toHaveBeenCalledWith(
      { ...taskPropertiesValue, status: 'done' },
      { id: 'status' },
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
  tags: ['!dev', '!autodocs'],
}

export const LoadingShowsSkeletons: Story = {
  args: { loading: { owner: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('status', { name: 'Carregando Responsável' }),
    ).toHaveAttribute('aria-busy', 'true')
    await expect(canvas.getAllByRole('status')).toHaveLength(1)
  },
  tags: ['!dev', '!autodocs'],
}

export const LabelColumnFitsItsLongestLabel: Story = {
  play: async ({ canvasElement }) => {
    const columns = new Map<number, { label: number; value: number }>()
    for (const row of canvasElement.querySelectorAll(
      '[data-slot=record-group-row]',
    )) {
      const label = row.querySelector('[data-slot=record-group-row-label]')
      const value = row.querySelector('[data-slot=record-group-row-value]')
      if (!label?.lastElementChild || !value)
        throw new Error('row without label or value')
      const box = label.getBoundingClientRect()
      const text = label.lastElementChild.getBoundingClientRect()
      const left = Math.round(box.left)
      await expect(Math.round(box.width)).toBeLessThanOrEqual(144)
      const column = columns.get(left)
      columns.set(left, {
        label: Math.max(column?.label ?? 0, text.right),
        value: value.getBoundingClientRect().left,
      })
    }
    await expect(columns.size).toBe(2)
    for (const { label, value } of columns.values()) {
      await expect(Math.round(value - label)).toBe(16)
    }
  },
  tags: ['!dev', '!autodocs'],
}

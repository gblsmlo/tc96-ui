import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordProperties3 } from '@tc96/ui/blocks/application/record-properties/record-properties-3'
import { statusLabels } from '@tc96/ui/lib/vocabulary'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  taskDisplayLabels,
  taskPropertiesLabels,
  taskPropertiesOptions,
  taskPropertiesSchema,
  taskPropertiesValue,
} from '../fixtures/task-properties.tsx'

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
  component: RecordProperties3,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Properties/RecordProperties3',
} satisfies Meta<typeof RecordProperties3<typeof taskPropertiesSchema>>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordProperties3',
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

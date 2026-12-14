import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogTask2 } from '@tc96/blocks/application/record-dialog/record-dialog-task-2'
import { propertyLabels, statusLabels } from '@tc96/primitives/lib/vocabulary'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { recordDialogTaskOptions } from '../fixtures/record-dialog-task.ts'

const meta = {
  args: {
    defaultValues: { status: 'todo', visibility: 'workspace' },
    onCreate: fn(),
    onOpenChange: fn(),
    onVisibleChange: fn(),
    open: true,
    options: recordDialogTaskOptions,
  },
  component: RecordDialogTask2,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Tasks/RecordDialogTask2',
} satisfies Meta<typeof RecordDialogTask2>

export default meta

type Story = StoryObj<typeof meta>

const findDialog = (canvasElement: HTMLElement) =>
  within(canvasElement.ownerDocument.body).findByRole('dialog', {
    name: /Nova tarefa/,
  })

const propertyValue = async (canvasElement: HTMLElement, label: string) =>
  within(await findDialog(canvasElement)).getByRole('combobox', {
    name: new RegExp(`^${label}`),
  })

export const Default: Story = {
  name: 'RecordDialogTask2',
}

export const ValuesSitInlineAsBadgesWithTheirIcon: Story = {
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await expect(
      dialog.querySelector('[data-slot="record-group-row"]'),
    ).toBeNull()
    for (const label of [propertyLabels.status, propertyLabels.priority]) {
      const value = await propertyValue(canvasElement, label)
      await expect(value).toHaveAttribute('data-variant', 'badge')
      await expect(value.querySelector('svg')).not.toBeNull()
    }
  },
  tags: ['!dev', '!autodocs'],
}

export const AddsADueDateWithTheDueIcon: Story = {
  play: async ({ args, canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Mais propriedades' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', {
        name: propertyLabels.dueDate,
      }),
    )
    await waitFor(() =>
      expect(args.onVisibleChange).toHaveBeenCalledWith([
        'status',
        'assigneeIds',
        'priority',
        'dueAt',
      ]),
    )
    await userEvent.keyboard('{Escape}')
    await expect(
      await within(dialog).findByRole('button', {
        name: new RegExp(`^${propertyLabels.dueDate}`),
      }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const CreatesWithTheTaskFields: Story = {
  play: async ({ args, canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await userEvent.type(
      within(dialog).getByRole('textbox', { name: 'Título da tarefa' }),
      'Protocolar recurso',
    )
    await userEvent.click(
      await propertyValue(canvasElement, propertyLabels.status),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: statusLabels.done }),
    )
    await userEvent.click(
      within(dialog).getByRole('button', { name: /Criar tarefa/ }),
    )
    await waitFor(() =>
      expect(args.onCreate).toHaveBeenCalledWith({
        assigneeIds: [],
        description: '',
        dueAt: null,
        kindId: null,
        priority: null,
        status: 'done',
        tagIds: [],
        title: 'Protocolar recurso',
        visibility: 'workspace',
      }),
    )
  },
  tags: ['!dev', '!autodocs'],
}

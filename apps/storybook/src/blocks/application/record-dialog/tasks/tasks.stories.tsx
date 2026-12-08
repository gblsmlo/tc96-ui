import type { Meta, StoryObj } from '@storybook/react-vite'
import { TasksRecordDialog } from '@tc96/ui/blocks/application/record-dialog/tasks'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  tasksRecordDialogPeople,
  tasksRecordDialogTags,
  tasksRecordDialogTypes,
} from '../fixtures/tasks-record-dialog.ts'

const meta = {
  args: {
    labels: { titleAncestor: 'Lemind' },
    onCreate: fn(),
    onOpenChange: fn(),
    onPropertiesChange: fn(),
    open: true,
    people: tasksRecordDialogPeople,
    tags: tasksRecordDialogTags,
    typeOptions: tasksRecordDialogTypes,
  },
  component: TasksRecordDialog,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Record Dialog/Tasks',
} satisfies Meta<typeof TasksRecordDialog>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Tasks',
}

export const AllProperties: Story = {
  args: {
    defaultProperties: [
      'status',
      'priority',
      'type',
      'assignee',
      'schedule',
      'due',
      'visibility',
      'tags',
    ],
  },
  name: 'All properties',
}

const dialog = (canvasElement: HTMLElement) =>
  within(canvasElement.ownerDocument.body).findByRole('dialog', {
    name: 'Nova tarefa',
  })

export const CreatesWithTitle: Story = {
  play: async ({ args, canvasElement }) => {
    const sheet = await dialog(canvasElement)
    await userEvent.type(
      within(sheet).getByRole('textbox', { name: 'Título da tarefa' }),
      'Protocolar recurso',
    )
    await userEvent.click(
      within(sheet).getByRole('button', { name: /Criar tarefa/ }),
    )
    await waitFor(() =>
      expect(args.onCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          priority: 'none',
          status: 'todo',
          tags: [],
          title: 'Protocolar recurso',
          visibility: 'workspace',
        }),
      ),
    )
    await waitFor(() => expect(args.onOpenChange).toHaveBeenCalledWith(false))
  },
  tags: ['!dev', '!autodocs'],
}

export const EmptyTitleShowsError: Story = {
  play: async ({ args, canvasElement }) => {
    const sheet = await dialog(canvasElement)
    await userEvent.click(
      within(sheet).getByRole('button', { name: /Criar tarefa/ }),
    )
    await expect(await within(sheet).findByRole('alert')).toHaveTextContent(
      'Dê um título à tarefa.',
    )
    await expect(args.onCreate).not.toHaveBeenCalled()
    await userEvent.type(
      within(sheet).getByRole('textbox', { name: 'Título da tarefa' }),
      'A',
    )
    await waitFor(() => expect(within(sheet).queryByRole('alert')).toBeNull())
  },
  tags: ['!dev', '!autodocs'],
}

export const AddsAnOptionalProperty: Story = {
  play: async ({ args, canvasElement }) => {
    const sheet = await dialog(canvasElement)
    await expect(
      within(sheet).queryByRole('combobox', { name: /^Visibilidade/ }),
    ).toBeNull()
    await userEvent.click(
      within(sheet).getByRole('button', { name: 'Mais propriedades' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Visibilidade' }),
    )
    await waitFor(() =>
      expect(args.onPropertiesChange).toHaveBeenCalledWith([
        'status',
        'priority',
        'schedule',
        'due',
        'visibility',
      ]),
    )
    await expect(
      await within(sheet).findByRole('combobox', { name: /^Visibilidade/ }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const CreateMoreKeepsTheDialogOpen: Story = {
  play: async ({ args, canvasElement }) => {
    const sheet = await dialog(canvasElement)
    await userEvent.click(
      within(sheet).getByRole('switch', { name: 'Criar mais' }),
    )
    const title = within(sheet).getByRole('textbox', {
      name: 'Título da tarefa',
    })
    await userEvent.type(title, 'Primeira tarefa')
    await userEvent.click(
      within(sheet).getByRole('button', { name: /Criar tarefa/ }),
    )
    await waitFor(() =>
      expect(args.onCreate).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'Primeira tarefa' }),
      ),
    )
    await waitFor(() => expect(title).toHaveValue(''))
    await expect(args.onOpenChange).not.toHaveBeenCalledWith(false)
    await expect(sheet).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const CreatesWithPrefilledTitleAndDescription: Story = {
  args: {
    defaultValues: {
      description: 'Publicação de 12/03 com prazo de 15 dias.',
      title: 'Responder publicação',
    },
  },
  play: async ({ args, canvasElement }) => {
    const sheet = await dialog(canvasElement)
    await expect(
      within(sheet).getByRole('textbox', { name: 'Descrição da tarefa' }),
    ).toHaveValue('Publicação de 12/03 com prazo de 15 dias.')
    await userEvent.click(
      within(sheet).getByRole('button', { name: /Criar tarefa/ }),
    )
    await waitFor(() =>
      expect(args.onCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          description: 'Publicação de 12/03 com prazo de 15 dias.',
          title: 'Responder publicação',
        }),
      ),
    )
  },
  tags: ['!dev', '!autodocs'],
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogTask1 } from '@tc96/blocks/application/record-dialog/record-dialog-task-1'
import { propertyLabels, statusLabels } from '@tc96/primitives/lib/vocabulary'
import {
  expect,
  fn,
  mocked,
  screen,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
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
  component: RecordDialogTask1,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Tasks/RecordDialogTask1',
} satisfies Meta<typeof RecordDialogTask1>

export default meta

type Story = StoryObj<typeof meta>

const findDialog = (canvasElement: HTMLElement) =>
  within(canvasElement.ownerDocument.body).findByRole('dialog', {
    name: /Nova tarefa/,
  })

const openMenu = async (canvasElement: HTMLElement) => {
  const dialog = await findDialog(canvasElement)
  await userEvent.click(
    within(dialog).getByRole('button', { name: 'Mais propriedades' }),
  )
}

const checkedItems = async () =>
  (await screen.findAllByRole('menuitemcheckbox'))
    .filter((item) => item.getAttribute('aria-checked') === 'true')
    .map((item) => item.textContent)

const titleField = async (canvasElement: HTMLElement) =>
  within(await findDialog(canvasElement)).getByRole('textbox', {
    name: 'Título da tarefa',
  })

const submit = async (canvasElement: HTMLElement) =>
  userEvent.click(
    within(await findDialog(canvasElement)).getByRole('button', {
      name: /Criar tarefa/,
    }),
  )

export const Default: Story = {
  name: 'RecordDialogTask1',
}

export const OpensWithStatusAssigneesAndPriority: Story = {
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement)
    await expect(await checkedItems()).toEqual([
      propertyLabels.status,
      propertyLabels.assignees,
      propertyLabels.priority,
    ])
  },
  tags: ['!dev', '!autodocs'],
}

export const AddsAPropertyFromTheMenu: Story = {
  play: async ({ args, canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    const visibility = new RegExp(`^${propertyLabels.visibility}`)
    await expect(
      within(dialog).queryByRole('combobox', { name: visibility }),
    ).toBeNull()
    await openMenu(canvasElement)
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', {
        name: propertyLabels.visibility,
      }),
    )
    await waitFor(() =>
      expect(args.onVisibleChange).toHaveBeenCalledWith([
        'status',
        'assigneeIds',
        'priority',
        'visibility',
      ]),
    )
    await expect(
      await within(dialog).findByRole('combobox', { name: visibility }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const RemovesAPropertyFromTheMenu: Story = {
  play: async ({ args, canvasElement }) => {
    await openMenu(canvasElement)
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', {
        name: propertyLabels.priority,
      }),
    )
    await waitFor(() =>
      expect(args.onVisibleChange).toHaveBeenCalledWith([
        'status',
        'assigneeIds',
      ]),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const FollowsAStoredChoiceAndSkipsUnknownIds: Story = {
  args: { defaultVisible: ['dueAt', 'assignee', 'status'] },
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement)
    await expect(await checkedItems()).toEqual([
      propertyLabels.dueDate,
      propertyLabels.status,
    ])
  },
  tags: ['!dev', '!autodocs'],
}

export const CreatesWithTheTaskFields: Story = {
  play: async ({ args, canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await userEvent.type(
      await titleField(canvasElement),
      '  Protocolar recurso  ',
    )
    await userEvent.click(
      within(dialog).getByRole('combobox', {
        name: new RegExp(`^${propertyLabels.status}`),
      }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: statusLabels.done }),
    )
    await submit(canvasElement)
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
    await waitFor(() => expect(args.onOpenChange).toHaveBeenCalledWith(false))
  },
  tags: ['!dev', '!autodocs'],
}

export const EmptyTitleShowsAnError: Story = {
  play: async ({ args, canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await submit(canvasElement)
    await expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      'Dê um título à tarefa.',
    )
    await expect(args.onCreate).not.toHaveBeenCalled()
    await userEvent.type(await titleField(canvasElement), 'A')
    await waitFor(() => expect(within(dialog).queryByRole('alert')).toBeNull())
  },
  tags: ['!dev', '!autodocs'],
}

export const PrefilledValuesReachTheCreate: Story = {
  args: {
    defaultValues: {
      description: 'Publicação de 12/03 com prazo de 15 dias.',
      status: 'todo',
      title: 'Responder publicação',
      visibility: 'workspace',
    },
  },
  play: async ({ args, canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await expect(
      within(dialog).getByRole('textbox', { name: 'Descrição da tarefa' }),
    ).toHaveValue('Publicação de 12/03 com prazo de 15 dias.')
    await submit(canvasElement)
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

export const CreateMoreKeepsTheDialogOpen: Story = {
  play: async ({ args, canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await userEvent.click(
      within(dialog).getByRole('switch', { name: 'Criar mais' }),
    )
    await userEvent.type(await titleField(canvasElement), 'Primeira tarefa')
    await submit(canvasElement)
    await waitFor(() =>
      expect(args.onCreate).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'Primeira tarefa' }),
      ),
    )
    await waitFor(async () =>
      expect(await titleField(canvasElement)).toHaveValue(''),
    )
    await expect(args.onOpenChange).not.toHaveBeenCalledWith(false)
  },
  tags: ['!dev', '!autodocs'],
}

export const RejectedCreateShowsItsMessage: Story = {
  beforeEach: ({ args }) => {
    mocked(args.onCreate).mockRejectedValue(new Error('Sem conexão.'))
  },
  play: async ({ args, canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await userEvent.type(await titleField(canvasElement), 'Revisar contrato')
    await submit(canvasElement)
    await expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      'Sem conexão.',
    )
    await expect(await titleField(canvasElement)).toHaveValue(
      'Revisar contrato',
    )
    await expect(args.onOpenChange).not.toHaveBeenCalledWith(false)
  },
  tags: ['!dev', '!autodocs'],
}

export const EachRowShowsItsIconInTheValueNotTheLabel: Story = {
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    for (const label of [
      propertyLabels.status,
      propertyLabels.assignees,
      propertyLabels.priority,
    ]) {
      const row = within(dialog)
        .getByText(label)
        .closest<HTMLElement>('[data-slot="record-group-row"]')
      await expect(row).not.toBeNull()
      await expect(
        row?.querySelector('[data-slot="record-group-row-label"] svg'),
      ).toBeNull()
      await expect(
        row?.querySelector('[data-slot="record-group-row-value"] svg'),
      ).not.toBeNull()
    }
  },
  tags: ['!dev', '!autodocs'],
}

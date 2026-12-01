import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { shellDecorators } from '../fixtures/shell.tsx'
import {
  ComposedAlvarasWithDialog,
  ComposedCaseExpensesWithDialog,
  ComposedEntriesWithDialog,
  type FinanceWithDialogProps,
} from './finance-layouts.tsx'

const meta = {
  args: { onAdd: fn() },
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Finance/Layouts',
} satisfies Meta<FinanceWithDialogProps>

export default meta

type Story = StoryObj<FinanceWithDialogProps>

const closeDialog = async (dialog: HTMLElement) => {
  await userEvent.click(
    within(dialog).getByRole('button', { name: 'Cancelar' }),
  )
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
}

export const CaseExpensesWithDialog: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The case expenses group with its Adicionar action wired to the `caseExpenses` finance record dialog. The group and the dialog are two blocks: this story is the consumer that opens one from the other.',
      },
    },
  },
  render: (args) => <ComposedCaseExpensesWithDialog {...args} />,
  play: async ({ args, canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Despesas do caso/,
    })

    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(
      within(group).getByRole('button', { name: 'Adicionar despesa' }),
    )
    await expect(args.onAdd).toHaveBeenCalledTimes(1)

    const dialog = await screen.findByRole('dialog', { name: 'Nova despesa' })
    await waitFor(() =>
      expect(within(dialog).getByText('Reclamação trabalhista')).toBeVisible(),
    )
    await expect(
      within(dialog).getByRole('button', { name: 'Adicionar despesa' }),
    ).toBeDisabled()

    await closeDialog(dialog)
  },
}

export const AlvarasWithDialog: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The alvarás group with its Registrar alvará action wired to the `alvaras` finance record dialog.',
      },
    },
  },
  render: (args) => <ComposedAlvarasWithDialog {...args} />,
  play: async ({ args, canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Alvarás/,
    })

    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(
      within(group).getByRole('button', { name: 'Registrar alvará' }),
    )
    await expect(args.onAdd).toHaveBeenCalledTimes(1)

    const dialog = await screen.findByRole('dialog', {
      name: 'Registrar alvará',
    })
    await expect(
      within(dialog).getByRole('button', { name: 'Confirmar divisão' }),
    ).toBeDisabled()

    await closeDialog(dialog)
  },
}

export const EntriesWithDialog: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The entries group whose Novo lançamento action opens a menu of Receita, Despesa and Transferência; the chosen item becomes the `kind` of the `entries` finance record dialog.',
      },
    },
  },
  render: (args) => <ComposedEntriesWithDialog {...args} />,
  play: async ({ args, canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Lançamentos/,
    })
    const choices = [
      {
        id: 'income',
        item: 'Receita',
        submit: 'Criar receita',
        title: 'Novo lançamento',
      },
      {
        id: 'expense',
        item: 'Despesa',
        submit: 'Criar despesa',
        title: 'Novo lançamento',
      },
      {
        id: 'transfer',
        item: 'Transferência',
        submit: 'Transferir',
        title: 'Nova transferência',
      },
    ]

    await expect(screen.queryByRole('dialog')).toBeNull()
    for (const [index, { id, item, submit, title }] of choices.entries()) {
      await userEvent.click(
        within(group).getByRole('button', { name: 'Novo lançamento' }),
      )
      await expect(
        (await screen.findAllByRole('menuitem')).map(
          (menuItem) => menuItem.textContent,
        ),
      ).toEqual(['Receita', 'Despesa', 'Transferência'])
      await userEvent.click(await screen.findByRole('menuitem', { name: item }))
      await expect(args.onAdd).toHaveBeenCalledTimes(index + 1)
      await expect(args.onAdd).toHaveBeenLastCalledWith(id)

      const dialog = await screen.findByRole('dialog', { name: title })
      await expect(
        within(dialog).getByRole('button', { name: submit }),
      ).toBeDisabled()

      await closeDialog(dialog)
    }
  },
}

import { type PropertyOption, TagsProperty } from '@tc96/patterns'
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { ptBRPropertyLabels } from '../../properties-labels'
import { TagsCanvas } from './tags-fixtures'

const documents: PropertyOption = { label: 'Documentos', value: 'documents' }
const returns: PropertyOption = { label: 'Retorno', value: 'return' }

const meta = preview.meta({
  args: {
    ariaLabel: 'Tags da tarefa',
    labels: ptBRPropertyLabels.tags,
    onValueChange: fn(),
    options: [documents, returns],
    placeholder: 'Adicionar uma tag',
    value: ['documents'],
  },
  component: TagsProperty,
  decorators: [TagsCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Properties/TagsProperty/Behaviors',
})

const closeList = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
}

export const PickingATagReportsTheNextList = meta.story({
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Adicionar tag' }))
    await userEvent.click(
      await screen.findByRole('option', { name: 'Retorno' }),
    )
    await closeList()

    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith([
      'documents',
      'return',
    ])
  },
})

export const PickingAnAppliedTagRemovesIt = meta.story({
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Adicionar tag' }))
    await userEvent.click(
      await screen.findByRole('option', { name: 'Documentos' }),
    )
    await closeList()

    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith([])
  },
})

export const ActionReportsTheTagInsteadOfTheList = meta.story({
  args: { action: fn() },
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Remover tag Documentos' }),
    )

    await expect(args.action).toHaveBeenCalledOnce()
    await expect(args.action).toHaveBeenCalledWith([], {
      added: null,
      previousValue: ['documents'],
      removed: documents,
    })
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const EnterOpensTheListWithNoSearchField = meta.story({
  args: { value: [] },
  play: async ({ canvas }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Adicionar tag' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    await expect(
      await screen.findByRole('option', { name: 'Retorno' }),
    ).toBeInTheDocument()
    await expect(
      screen.queryByRole('combobox', { name: 'Tags da tarefa' }),
    ).toBeNull()
    await closeList()
  },
})

export const LoadingAndEmptyListSaySo = meta.story({
  args: { isLoading: true, options: [], value: [] },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Adicionar tag' }))

    await expect(
      await screen.findByText('Carregando tags…'),
    ).toBeInTheDocument()
    await expect(
      screen.getByText('Nenhuma tag encontrada.'),
    ).toBeInTheDocument()

    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryByText('Carregando tags…')).toBeNull(),
    )
  },
})

export const CountTriggerOpensTheList = meta.story({
  args: { display: 'count' },
  play: async ({ canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Tags da tarefa: 1 Tag' }),
    )

    await expect(
      await screen.findByRole('option', { name: 'Documentos' }),
    ).toHaveAttribute('aria-selected', 'true')
    await closeList()
  },
})

export const DropdownPlacementAlignsTheList = meta.story({
  args: { dropdownPlacement: { align: 'start' } },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Adicionar tag' }))
    const option = await screen.findByRole('option', { name: 'Documentos' })

    await expect(
      option.closest('[data-slot="combobox-positioner"]'),
    ).toHaveAttribute('data-align', 'start')
    await closeList()
  },
})

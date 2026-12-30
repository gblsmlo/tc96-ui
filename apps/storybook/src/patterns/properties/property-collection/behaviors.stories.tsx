import { PropertyCollection, type PropertyCollectionItem } from '@tc96/patterns'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { ptBRPropertyLabels } from '../properties-labels'
import { PropertyCollectionCanvas } from './property-collection-fixtures'
import {
  ComposedPropertyCollection,
  propertyCollectionArgs,
} from './property-collection-harness'

const items: readonly PropertyCollectionItem[] = [
  {
    defaultVisible: true,
    id: 'status',
    label: 'Status',
    render: () => <span>Em progresso</span>,
  },
  {
    defaultVisible: true,
    id: 'assignee',
    label: 'Responsável',
    render: () => <span>Definir responsável</span>,
  },
  {
    id: 'tags',
    label: 'Etiquetas',
    render: () => <span>Adicionar etiqueta</span>,
  },
]

const meta = preview.meta({
  args: {
    ariaLabel: 'Propriedades da tarefa',
    items,
    labels: ptBRPropertyLabels.collection,
    onVisibleChange: fn(),
  },
  component: PropertyCollection,
  decorators: [PropertyCollectionCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PropertyCollection/Behaviors',
})

const openMenu = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Ajustar propriedades' }),
  )
  return within(await screen.findByRole('menu'))
}

const closeMenu = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

export const MenuShowsAndHidesInCatalogOrder = meta.story({
  play: async ({ args, canvas, canvasElement }) => {
    const menu = await openMenu(canvasElement)
    await expect(
      menu
        .getAllByRole('menuitemcheckbox')
        .map((item) => [item.textContent, item.getAttribute('aria-checked')]),
    ).toEqual([
      ['Status', 'true'],
      ['Responsável', 'true'],
      ['Etiquetas', 'false'],
    ])

    await userEvent.click(
      menu.getByRole('menuitemcheckbox', { name: 'Status' }),
    )
    await expect(args.onVisibleChange).toHaveBeenLastCalledWith(['assignee'])
    await expect(canvas.queryByText('Em progresso')).toBeNull()

    await userEvent.click(
      menu.getByRole('menuitemcheckbox', { name: 'Etiquetas' }),
    )
    await userEvent.click(
      menu.getByRole('menuitemcheckbox', { name: 'Status' }),
    )
    await expect(args.onVisibleChange).toHaveBeenLastCalledWith([
      'status',
      'assignee',
      'tags',
    ])
    await expect(canvas.getByText('Adicionar etiqueta')).toBeInTheDocument()
    await closeMenu()
  },
})

export const MenuWorksFromTheKeyboard = meta.story({
  play: async ({ args, canvas }) => {
    const trigger = canvas.getByRole('button', { name: 'Ajustar propriedades' })

    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    const first = await screen.findByRole('menuitemcheckbox', {
      name: 'Status',
    })
    await waitFor(() => expect(first).toHaveFocus())
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}')

    await expect(args.onVisibleChange).toHaveBeenCalledOnce()
    await expect(args.onVisibleChange).toHaveBeenCalledWith([
      'status',
      'assignee',
      'tags',
    ])
    await closeMenu()
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

export const ControlledVisibilityOnlyReports = meta.story({
  args: { visible: ['tags'] },
  play: async ({ args, canvas, canvasElement }) => {
    const menu = await openMenu(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitemcheckbox', { name: 'Status' }),
    )

    await expect(args.onVisibleChange).toHaveBeenCalledOnce()
    await expect(args.onVisibleChange).toHaveBeenCalledWith(['status', 'tags'])
    await expect(canvas.queryByText('Em progresso')).toBeNull()
    await closeMenu()
  },
})

export const RetryReportsIt = meta.story({
  args: { error: true, onRetry: fn() },
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Tentar novamente' }),
    )

    await expect(args.onRetry).toHaveBeenCalledOnce()
  },
})

export const ReadOnlyKeepsEachPropertyEditable = meta.story({
  render: () => (
    <ComposedPropertyCollection {...propertyCollectionArgs} readOnly />
  ),
  play: async ({ canvas }) => {
    await userEvent.click(
      canvas.getByRole('combobox', { name: 'Status: In progress' }),
    )

    await expect(await screen.findByRole('listbox')).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
})

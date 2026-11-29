import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupFilter,
  type RecordGroupFilterValues,
} from '@tc96/ui/patterns'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'

const filters = [
  {
    allLabel: 'Todos os tipos',
    id: 'kind',
    label: 'Tipo',
    options: [
      { label: 'Tarefas', value: 'task' },
      { label: 'Prazos', value: 'deadline' },
      { label: 'Eventos', value: 'event' },
    ],
  },
  {
    allLabel: 'Todos os períodos',
    id: 'period',
    label: 'Período',
    options: [
      { label: 'Futuros', value: 'upcoming' },
      { label: 'Passados', value: 'past' },
    ],
  },
]

const sortOptions = [
  { label: 'Mais próximo', value: 'asc' },
  { label: 'Mais distante', value: 'desc' },
]

const onFilterValuesChange = fn()
const onSortChange = fn()

function ControlledFilter() {
  const [filterValues, setFilterValues] = useState<RecordGroupFilterValues>({})
  const [sortValue, setSortValue] = useState('asc')

  return (
    <RecordGroupFilter
      clearLabel="Limpar filtros"
      filterLabel="Filtros"
      filters={filters}
      filterValues={filterValues}
      label="Filtrar"
      onFilterValuesChange={(next) => {
        onFilterValuesChange(next)
        setFilterValues(next)
      }}
      onSortChange={(next) => {
        onSortChange(next)
        setSortValue(next)
      }}
      sortLabel="Ordenar"
      sortOptions={sortOptions}
      sortValue={sortValue}
    />
  )
}

const openPopup = async (canvasElement: HTMLElement, name = 'Filtrar') => {
  await userEvent.click(within(canvasElement).getByRole('button', { name }))
  const menu = await screen.findByRole('menu', { name: 'Filtrar' })
  await waitFor(() => expect(menu).toBeVisible())
  return within(menu)
}

const openSubmenu = async (
  popup: ReturnType<typeof within>,
  trigger: string | RegExp,
  firstItem: { name: string; role: 'menuitemcheckbox' | 'menuitemradio' },
) => {
  await userEvent.click(popup.getByRole('menuitem', { name: trigger }))
  const item = await screen.findByRole(firstItem.role, {
    name: firstItem.name,
  })
  const submenu = item.closest<HTMLElement>('[role="menu"]')
  if (!submenu) throw new Error('No submenu opened')
  await waitFor(() => expect(submenu).toBeVisible())
  return within(submenu)
}

const meta = {
  tags: ['!autodocs'],
  title: 'Patterns/Records/Group/Behavior',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const FilterTrigger: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'With no active filter the trigger is an icon button named by `label` alone, closed and with its icon hidden from assistive technology.',
      },
    },
  },
  render: () => <RecordGroupFilter label="Filtrar" />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Filtrar',
    })

    await expect(trigger.querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(trigger).not.toHaveAttribute('data-active')
  },
}

export const FilterParts: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Each part renders only with its props: a sort alone shows the sort submenu and no filter section or Clear filters, since there is nothing to clear.',
      },
    },
  },
  render: () => (
    <RecordGroupFilter
      clearLabel="Limpar filtros"
      label="Filtrar"
      sortLabel="Ordenar"
      sortOptions={sortOptions}
      sortValue="asc"
    />
  ),
  play: async ({ canvasElement }) => {
    const popup = await openPopup(canvasElement)

    await expect(
      popup.getByRole('menuitem', { name: /^Ordenar/ }),
    ).toHaveTextContent('OrdenarMais próximo')
    await expect(popup.queryByRole('group', { name: 'Filtros' })).toBeNull()
    await expect(
      popup.queryByRole('menuitem', { name: 'Limpar filtros' }),
    ).toBeNull()
    await userEvent.keyboard('{Escape}')
  },
}

export const FilterSubmenus: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The `ViewSettings` popover: the Filtros section holds one submenu per field, whose all item stays checked while the field selects nothing. Checking an option reports the values by field id, counts it on the trigger (`Filtrar (1)`) and enables Clear filters, which empties every field and keeps the menu open.',
      },
    },
  },
  render: () => <ControlledFilter />,
  play: async ({ canvasElement }) => {
    onFilterValuesChange.mockClear()
    const popup = await openPopup(canvasElement)

    await expect(popup.getByRole('group', { name: 'Filtros' })).toBeVisible()
    await expect(
      popup.getByRole('menuitem', { name: 'Limpar filtros' }),
    ).toHaveAttribute('aria-disabled', 'true')

    const kind = await openSubmenu(popup, 'Tipo', {
      name: 'Todos os tipos',
      role: 'menuitemcheckbox',
    })
    await expect(
      kind.getByRole('menuitemcheckbox', { name: 'Todos os tipos' }),
    ).toBeChecked()
    await userEvent.click(
      kind.getByRole('menuitemcheckbox', { name: 'Prazos' }),
    )
    await expect(onFilterValuesChange).toHaveBeenLastCalledWith({
      kind: ['deadline'],
    })
    await expect(
      kind.getByRole('menuitemcheckbox', { name: 'Todos os tipos' }),
    ).not.toBeChecked()
    await expect(
      within(canvasElement).getByRole('button', { name: 'Filtrar (1)' }),
    ).toHaveAttribute('data-active', 'true')

    await userEvent.keyboard('{Escape}')
    const clear = popup.getByRole('menuitem', { name: 'Limpar filtros' })
    await expect(clear).not.toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(clear)
    await expect(onFilterValuesChange).toHaveBeenLastCalledWith({})
    await expect(
      within(canvasElement).getByRole('button', { name: 'Filtrar' }),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}')
  },
}

export const FilterSort: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The sort submenu shows the current option after its label, as `ViewSettingsSubmenu` does, and reports the chosen value; `Escape` closes the popover and returns focus to the trigger.',
      },
    },
  },
  render: () => <ControlledFilter />,
  play: async ({ canvasElement }) => {
    onSortChange.mockClear()
    const popup = await openPopup(canvasElement)

    await expect(
      popup.getByRole('menuitem', { name: /^Ordenar/ }),
    ).toHaveTextContent('OrdenarMais próximo')
    const sort = await openSubmenu(popup, /^Ordenar/, {
      name: 'Mais próximo',
      role: 'menuitemradio',
    })
    await userEvent.click(
      sort.getByRole('menuitemradio', { name: 'Mais distante' }),
    )
    await expect(onSortChange).toHaveBeenCalledWith('desc')

    await userEvent.keyboard('{Escape}{Escape}')
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Filtrar',
    })
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

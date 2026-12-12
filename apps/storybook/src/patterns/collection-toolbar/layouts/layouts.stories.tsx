import type { Meta, StoryObj } from '@storybook/react-vite'
import { CollectionToolbar } from '@tc96/ui/patterns'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import { CollectionToolbarCanvas } from '../collection-toolbar-canvas.tsx'
import { collectionToolbarControlArgs } from '../collection-toolbar-controls.ts'
import { ComposedToolbar } from '../collection-toolbar-layouts.tsx'
import {
  AppointmentsToolbar,
  appointmentToday,
  formatAppointmentPeriod,
  SearchFieldToolbar,
  ViewMenusToolbar,
} from '../collection-toolbar-usages.tsx'

const meta = {
  component: CollectionToolbar,
  decorators: [CollectionToolbarCanvas],
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Patterns/CollectionToolbar/Layouts',
} satisfies Meta<typeof CollectionToolbar>

export default meta

type Story = StoryObj<typeof meta>

const describe = (story: string) => ({ docs: { description: { story } } })

const toolbarIn = (canvasElement: HTMLElement, name = 'Controles da coleção') =>
  within(within(canvasElement).getByRole('toolbar', { name }))

export const WithViewMenu: Story = {
  parameters: describe(
    `A task list that shows each view menu on its own: the title in \`left\`; in \`right\` the search first, then the filter with one submenu per property (status, priority, assignee, each option with its icon) and its count, the list, board and timeline switch, the sort and the grouping menus, and the action last.`,
  ),
  render: () => <ViewMenusToolbar />,
  play: async ({ canvasElement }) => {
    const toolbar = toolbarIn(canvasElement, 'Controles das tarefas')
    await expect(
      toolbar.getByRole('searchbox', { name: 'Buscar tarefas' }),
    ).toBeVisible()
    await expect(
      toolbar.getByRole('button', { name: 'Lista' }),
    ).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(toolbar.getByRole('button', { name: 'Ordenar' }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Prioridade' }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await userEvent.click(toolbar.getByRole('button', { name: 'Filtrar' }))
    const filters = within(await screen.findByRole('menu'))
    await userEvent.click(filters.getByRole('menuitem', { name: /Status/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Backlog' }),
    )
    await userEvent.keyboard('{Escape}')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await userEvent.click(toolbar.getByRole('button', { name: 'Filtrar' }))
    await expect(
      within(await screen.findByRole('menu')).getByRole('menuitem', {
        name: /Status.*Backlog/,
      }),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect(
      toolbar.getByRole('button', { name: 'Nova tarefa' }),
    ).toBeVisible()
  },
}

export const WithSearch: Story = {
  parameters: describe(
    `A contact list searched by name: the search field in \`left\`, the sort and type filter and the action in \`right\`.`,
  ),
  render: () => <SearchFieldToolbar />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('searchbox', { name: 'Buscar contatos' }),
    ).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Exibição' })).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Novo contato' }),
    ).toBeVisible()
  },
}

export const WithHeading: Story = {
  parameters: describe(
    `The header of a task list with no saved views: a heading with its description in \`left\`, the settings and the action in \`right\`.`,
  ),
  render: () => (
    <ComposedToolbar
      {...collectionToolbarControlArgs}
      ariaLabel="Controles das tarefas"
      left="heading"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('heading', { level: 2, name: 'Tarefas' }),
    ).toBeVisible()
    await expect(
      canvas.getByText('Acompanhe e organize o trabalho da equipe.'),
    ).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Nova tarefa' }),
    ).toBeVisible()
  },
}

export const WithMenusNavigations: Story = {
  parameters: describe(
    `The period controls of an agenda: today, the previous and next period and the current range in \`left\`, the day, week and month switch in \`center\`, and the creation action in \`right\`.`,
  ),
  render: () => <AppointmentsToolbar />,
  play: async ({ canvasElement }) => {
    const toolbar = toolbarIn(canvasElement, 'Controles da agenda')
    const today = appointmentToday()
    await expect(toolbar.getByRole('button', { name: 'Hoje' })).toBeVisible()
    await expect(
      toolbar.getByText(formatAppointmentPeriod(today, 'week')),
    ).toBeVisible()
    await expect(
      toolbar.getByRole('button', { name: 'Semana' }),
    ).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(toolbar.getByRole('button', { name: 'Dia' }))
    await expect(toolbar.getByRole('button', { name: 'Dia' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect(
      toolbar.getByText(formatAppointmentPeriod(today, 'day')),
    ).toBeVisible()
    await userEvent.click(toolbar.getByRole('button', { name: 'Semana' }))
    await expect(
      toolbar.getByRole('button', { name: 'Semana' }),
    ).toHaveAttribute('aria-pressed', 'true')
    await expect(
      toolbar.getByText(formatAppointmentPeriod(today, 'week')),
    ).toBeVisible()
    await expect(
      toolbar.getByRole('button', { name: 'Novo compromisso' }),
    ).toBeVisible()
  },
}

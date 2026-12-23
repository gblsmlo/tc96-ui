import type { Meta, StoryObj } from '@storybook/react-vite'
import { CollectionToolbar } from '@tc96/patterns'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import { CollectionToolbarCanvas } from './collection-toolbar-canvas.tsx'
import { collectionToolbarControlArgs } from './collection-toolbar-controls.ts'
import { ComposedToolbar } from './collection-toolbar-layouts.tsx'
import {
  AppointmentsToolbar,
  appointmentToday,
  formatAppointmentPeriod,
  SearchFieldToolbar,
  ViewMenusToolbar,
} from './collection-toolbar-usages.tsx'
import { collectionToolbarPtBr } from '../../vocabulary/pt-br/patterns/collection.ts'

const meta = {
  args: collectionToolbarPtBr,
  component: CollectionToolbar,
  decorators: [CollectionToolbarCanvas],
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Patterns/CollectionToolbar/Layouts',
} satisfies Meta<typeof CollectionToolbar>

export default meta

type Story = StoryObj<typeof meta>

const toolbarIn = (canvasElement: HTMLElement, name = 'Controles da coleção') =>
  within(within(canvasElement).getByRole('toolbar', { name }))

/** A task list that shows each view menu on its own. */
export const WithViewMenu: Story = {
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

/** A contact list searched by name. */
export const WithSearch: Story = {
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

/** The header of a task list with no saved views. */
export const WithHeading: Story = {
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

/** The period controls of an agenda. */
export const WithMenusNavigations: Story = {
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

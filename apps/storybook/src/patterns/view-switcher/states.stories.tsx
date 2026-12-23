import type { Meta, StoryObj } from '@storybook/react-vite'
import { defineViewSwitcher, ViewSwitcher } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { ViewSwitcherCanvas } from './view-switcher-canvas.tsx'
import {
  type ViewSwitcherControls,
  viewSwitcherControlArgs,
} from './view-switcher-controls.ts'
import { ComposedViewSwitcher } from './view-switcher-layouts.tsx'
import { viewSwitcherLabelsPtBr } from '../../vocabulary/pt-br/patterns/collection.ts'

const meta = {
  args: viewSwitcherControlArgs,
  component: ViewSwitcher as unknown as ComponentType<ViewSwitcherControls>,
  decorators: [ViewSwitcherCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedViewSwitcher {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/ViewSwitcher/States',
} satisfies Meta<ViewSwitcherControls>

export default meta

type Story = StoryObj<typeof meta>

const onAction = fn()

const savedGroupSchema = defineViewSwitcher({
  defaultView: 'all',
  groups: [
    {
      id: 'base',
      label: 'Views',
      views: [
        { id: 'all', label: 'Todas' },
        { id: 'team', label: 'Equipe' },
      ],
    },
    {
      actions: ['rename', 'duplicate', 'delete', 'update'],
      id: 'saved',
      label: 'Salvas',
      showLabel: true,
    },
  ],
  labels: { ...viewSwitcherLabelsPtBr, empty: 'Nada encontrado' },
  search: { label: 'Procurar', minViews: 0, placeholder: 'Procurar...' },
})

const labelledSchema = defineViewSwitcher({
  ...savedGroupSchema,
  labels: {
    ...savedGroupSchema.labels,
    modified: '{label} (alterada)',
    update: 'Atualizar “{label}”',
  },
})

const savedFixture = [{ id: 'mine', label: 'Minha fila' }]

const open = async (canvasElement: HTMLElement, name = 'Todas') => {
  await userEvent.click(within(canvasElement).getByRole('button', { name }))
  const dialog = await screen.findByRole('dialog', { name })
  await waitFor(() => expect(dialog).toBeVisible())
  return dialog
}

const closeDialog = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
}

/** A runtime group is still loading: skeleton rows replace the missing views. */
export const Loading: Story = {
  args: { loading: true },
  render: () => (
    <ViewSwitcher loading={{ saved: true }} schema={savedGroupSchema} />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    const saved = dialog.getByRole('group', { name: 'Salvas' })
    await expect(saved).toHaveAttribute('aria-busy', 'true')
    const skeletonRows = saved.querySelectorAll(
      ':scope > div[aria-hidden="true"]',
    )
    await expect(skeletonRows).toHaveLength(3)
    for (const row of skeletonRows) {
      await expect(row.querySelector('[data-slot="skeleton"]')).not.toBeNull()
    }
    await expect(
      dialog.getByRole('group', { name: 'Views' }),
    ).not.toHaveAttribute('aria-busy')
    await closeDialog()
  },
}

/** Duplicate and update stay unavailable while a save is pending. */
export const Pending: Story = {
  render: () => (
    <ViewSwitcher
      defaultValue="mine"
      modified
      onAction={onAction}
      pending
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const dialog = within(await open(canvasElement, 'Minha fila'))
    await expect(
      dialog.getByRole('button', { name: 'Atualizar view' }),
    ).toBeDisabled()
    await userEvent.click(
      dialog.getByRole('button', { name: 'Opções de Minha fila' }),
    )
    const menu = within(await screen.findByRole('menu'))
    await expect(
      menu.getByRole('menuitem', { name: 'Duplicar' }),
    ).toHaveAttribute('aria-disabled', 'true')
    await expect(onAction).not.toHaveBeenCalled()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await closeDialog()
  },
}

/** The trigger is written by labels.modified while the selection differs. */
export const Modified: Story = {
  render: () => (
    <ViewSwitcher
      defaultValue="mine"
      modified
      schema={labelledSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', {
        name: 'Minha fila (alterada)',
      }),
    ).toBeVisible()
  },
}

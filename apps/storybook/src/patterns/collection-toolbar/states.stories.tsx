import type { Meta, StoryObj } from '@storybook/react-vite'
import { CollectionToolbar } from '@tc96/patterns'
import { Action } from '@tc96/patterns/collection/shared/components/collection-action'
import type { ComponentType } from 'react'
import { expect, fn, userEvent, within } from 'storybook/test'
import { CollectionToolbarCanvas } from './collection-toolbar-canvas.tsx'
import {
  type CollectionToolbarControls,
  collectionToolbarControlArgs,
} from './collection-toolbar-controls.ts'
import { ComposedToolbar } from './collection-toolbar-layouts.tsx'
import { collectionToolbarPtBr } from '../../vocabulary/pt-br/patterns/collection.ts'

const meta = {
  args: collectionToolbarControlArgs,
  component: CollectionToolbar as ComponentType<CollectionToolbarControls>,
  decorators: [CollectionToolbarCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedToolbar {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/CollectionToolbar/States',
} satisfies Meta<CollectionToolbarControls>

export default meta

type Story = StoryObj<typeof meta>

const onAction = fn()

/** The heading shows only the title; the description line is gone. */
export const HeadingWithoutDescription: Story = {
  args: { description: '', left: 'heading', right: 'none' },
  play: async ({ canvasElement }) => {
    const heading = canvasElement.querySelector(
      '[data-slot="collection-toolbar-heading"]',
    )
    await expect(heading?.children).toHaveLength(1)
    await expect(
      heading?.querySelector('[data-slot="collection-toolbar-description"]'),
    ).toBeNull()
  },
}

/** The primary action stays on the bar and cannot be pressed. */
export const DisabledAction: Story = {
  render: () => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={<Action disabled label="Nova tarefa" onClick={onAction} />}
    />
  ),
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const action = within(canvasElement).getByRole('button', {
      name: 'Nova tarefa',
    })
    await expect(action).toHaveAttribute('aria-disabled', 'true')
    await expect(action).toHaveAttribute('data-disabled')
    await expect(getComputedStyle(action).opacity).toBe('0.64')
    await expect(getComputedStyle(action).pointerEvents).toBe('none')
    await userEvent.tab()
    await expect(action).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(onAction).not.toHaveBeenCalled()
  },
}

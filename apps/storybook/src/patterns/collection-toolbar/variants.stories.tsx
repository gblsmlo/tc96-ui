import type { Meta, StoryObj } from '@storybook/react-vite'
import { CollectionToolbar } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect, within } from 'storybook/test'
import { CollectionToolbarCanvas } from './collection-toolbar-canvas.tsx'
import {
  type CollectionToolbarControls,
  collectionToolbarControlArgs,
} from './collection-toolbar-controls.ts'
import { ComposedToolbar, DefaultSlots } from './collection-toolbar-layouts.tsx'

const meta = {
  args: collectionToolbarControlArgs,
  component: CollectionToolbar as ComponentType<CollectionToolbarControls>,
  decorators: [CollectionToolbarCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedToolbar {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/CollectionToolbar/Variants',
} satisfies Meta<CollectionToolbarControls>

export default meta

type Story = StoryObj<typeof meta>

/** Keeps the border and background of the toolbar frame. */
export const DefaultMode: Story = {
  args: { mode: 'default' },
  play: async ({ canvasElement }) => {
    const toolbar = within(canvasElement).getByRole('toolbar', {
      name: 'Controles da coleção',
    })
    await expect(toolbar).toHaveAttribute('data-mode', 'default')
    await expect(toolbar).not.toHaveClass('border-0')
    await expect(toolbar).not.toHaveClass('bg-transparent')
  },
}

/** Strips the frame; this is the default mode of the bar. */
export const Plain: Story = {
  args: { mode: 'plain' },
  render: () => <DefaultSlots />,
  play: async ({ canvasElement }) => {
    const toolbar = within(canvasElement).getByRole('toolbar', {
      name: 'Controles da coleção',
    })
    await expect(toolbar).toHaveAttribute('data-mode', 'plain')
    await expect(toolbar).toHaveClass('border-0', 'bg-transparent', 'p-0')
  },
}

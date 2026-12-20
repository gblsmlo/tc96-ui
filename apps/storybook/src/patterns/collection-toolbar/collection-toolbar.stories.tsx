import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  CollectionToolbar,
  CollectionToolbarDescription,
  CollectionToolbarGroup,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/patterns'
import type { ComponentType } from 'react'
import { CollectionToolbarCanvas } from './collection-toolbar-canvas.tsx'
import {
  type CollectionToolbarControls,
  collectionToolbarControlArgs,
  collectionToolbarControlArgTypes,
} from './collection-toolbar-controls.ts'
import { ComposedToolbar } from './collection-toolbar-layouts.tsx'

const meta = {
  args: collectionToolbarControlArgs,
  argTypes: collectionToolbarControlArgTypes,
  component: CollectionToolbar as ComponentType<CollectionToolbarControls>,
  decorators: [CollectionToolbarCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedToolbar {...args} />,
  subcomponents: {
    CollectionToolbarDescription,
    CollectionToolbarGroup,
    CollectionToolbarHeading,
    CollectionToolbarTitle,
  },
  tags: ['autodocs'],
  title: 'Patterns/CollectionToolbar',
} satisfies Meta<CollectionToolbarControls>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

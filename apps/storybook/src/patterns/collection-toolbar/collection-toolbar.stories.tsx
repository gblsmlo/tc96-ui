import {
  CollectionToolbar,
  CollectionToolbarDescription,
  CollectionToolbarGroup,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/patterns'
import type { ComponentType } from 'react'
import {
  CollectionToolbarCanvas,
  type CollectionToolbarControls,
  ComposedToolbar,
  collectionToolbarControlArgs,
  collectionToolbarControlArgTypes,
} from './collection-toolbar-fixtures.tsx'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: CollectionToolbarControls }>().meta({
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
})

export const Default = meta.story()

import { CollectionToolbar } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../.storybook/preview'
import {
  CollectionToolbarCanvas,
  type CollectionToolbarControls,
  ComposedToolbar,
  collectionToolbarControlArgs,
} from './collection-toolbar-fixtures.tsx'

const meta = preview.type<{ args: CollectionToolbarControls }>().meta({
  args: collectionToolbarControlArgs,
  component: CollectionToolbar as ComponentType<CollectionToolbarControls>,
  decorators: [CollectionToolbarCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedToolbar {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/CollectionToolbar/Variants',
})

/** For a bar that stands alone and needs its own border and background. */
export const DefaultMode = meta.story({ args: { mode: 'default' } })

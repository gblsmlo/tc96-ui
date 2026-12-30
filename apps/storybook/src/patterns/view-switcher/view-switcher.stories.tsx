import { CollectionToolbar, ViewSwitcher } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  contactViews,
  formatContactCount,
  savedViews,
  toolbarParameters,
  viewCounts,
  viewSwitcherControls,
} from './view-switcher-fixtures.tsx'

const meta = preview.meta({
  args: {
    counts: viewCounts,
    formatCountLabel: formatContactCount,
    onAction: fn(),
    onCreate: fn(),
    onValueChange: fn(),
    schema: contactViews,
    views: savedViews,
  },
  component: ViewSwitcher,
  parameters: { controls: viewSwitcherControls, ...toolbarParameters },
  render: (args) => (
    <CollectionToolbar
      aria-label="Contacts"
      left={<ViewSwitcher {...args} />}
    />
  ),
  tags: ['autodocs'],
  title: 'Patterns/ViewSwitcher',
})

export const Default = meta.story()

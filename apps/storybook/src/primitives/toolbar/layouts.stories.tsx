import { Toolbar } from '@tc96/primitives/toolbar'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedToolbar,
  toolbarArgs,
  type ActionArgs,
} from './toolbar-fixtures.tsx'

const meta = preview.type<{ args: ActionArgs }>().meta({
  title: 'Primitives/Toolbar/Layouts',
  component: Toolbar,
  tags: ['!autodocs'],
  args: { ...toolbarArgs, onAction: fn() },
  render: (args) => <ComposedToolbar {...args} />,
})

/** When the groups read apart without a line between them. */
export const WithoutSeparators = meta.story({
  render: (args) => <ComposedToolbar {...args} separators={false} />,
})

/** When the controls need no names for their groups. */
export const WithoutGroups = meta.story({
  render: (args) => <ComposedToolbar {...args} groups={false} />,
})

/** For a side rail, where the controls stack in a column. */
export const StackedControls = meta.story({
  args: { orientation: 'vertical' },
})

/** When the toolbar also searches the content it acts on. */
export const SearchInputBeforeAction = meta.story({
  render: (args) => <ComposedToolbar {...args} input />,
})

/** When the user needs a way to another page beside the actions. */
export const LinkBeforeGroups = meta.story({
  render: (args) => <ComposedToolbar {...args} link />,
})

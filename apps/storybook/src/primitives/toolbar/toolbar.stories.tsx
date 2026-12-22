import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from '@tc96/primitives/toolbar'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedToolbar,
  toolbarArgs,
  type ActionArgs,
} from './toolbar-fixtures.tsx'

const meta = preview.type<{ args: ActionArgs }>().meta({
  title: 'Primitives/Toolbar',
  component: Toolbar,
  subcomponents: {
    ToolbarButton,
    ToolbarGroup,
    ToolbarInput,
    ToolbarLink,
    ToolbarSeparator,
  },
  tags: ['autodocs'],
  args: { ...toolbarArgs, onAction: fn() },
  render: (args) => <ComposedToolbar {...args} />,
})

export const Default = meta.story()

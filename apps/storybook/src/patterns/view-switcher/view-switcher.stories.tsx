import { ViewSwitcher } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import {
  inToolbar,
  toolbarParameters,
  viewSwitcherArgs,
} from './view-switcher-fixtures.tsx'

const meta = preview.meta({
  args: viewSwitcherArgs,
  component: ViewSwitcher,
  decorators: [inToolbar],
  parameters: toolbarParameters,
  tags: ['autodocs'],
  title: 'Patterns/ViewSwitcher',
})

export const Default = meta.story()

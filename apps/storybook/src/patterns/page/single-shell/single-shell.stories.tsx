import { SingleShell } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import {
  SingleShellCanvas,
  singleShellArgs,
  singleShellParameters,
} from './single-shell-fixtures.tsx'

const meta = preview.meta({
  args: singleShellArgs,
  component: SingleShell,
  decorators: [SingleShellCanvas],
  parameters: singleShellParameters,
  tags: ['autodocs'],
  title: 'Patterns/Page/SingleShell',
})

export const Default = meta.story()

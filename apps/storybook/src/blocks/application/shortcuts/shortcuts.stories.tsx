import type { Meta, StoryObj } from '@storybook/react-vite'
import { Shortcuts1 as Shortcuts1Block } from '@tc96/blocks/application/shortcuts/shortcuts-1'
import { fn } from 'storybook/test'
import { shortcuts1PtBr } from './fixtures/shortcuts-1-texts.ts'
import { shortcuts } from './fixtures/shortcuts-1.ts'

const meta = {
  component: Shortcuts1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Shortcuts',
} satisfies Meta<typeof Shortcuts1Block>

export default meta

export const Shortcuts1: StoryObj<typeof Shortcuts1Block> = {
  args: {
    onSelect: fn(),
    shortcuts,
  },
  name: 'Shortcuts1',
  render: (args) => <Shortcuts1Block {...shortcuts1PtBr} {...args} />,
}

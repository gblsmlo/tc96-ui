import type { Meta, StoryObj } from '@storybook/react-native'
import { Button } from './button'
import { AddIcon, ButtonSizeColumn, buttonArgs } from './button-fixtures'

const meta = {
  title: 'Primitives/Button/Sizes',
  component: Button,
  args: buttonArgs,
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

const iconOnly = { 'aria-label': 'Add', children: <AddIcon /> }

export const All: Story = {
  render: (args) => <ButtonSizeColumn {...args} />,
}

export const Small: Story = { args: { size: 'sm' } }

export const Large: Story = { args: { size: 'lg' } }

export const ExtraLarge: Story = { args: { size: 'xl' } }

export const IconSmall: Story = { args: { ...iconOnly, size: 'icon-sm' } }

export const Icon: Story = { args: { ...iconOnly, size: 'icon' } }

export const IconLarge: Story = { args: { ...iconOnly, size: 'icon-lg' } }

export const IconExtraLarge: Story = { args: { ...iconOnly, size: 'icon-xl' } }

import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { fn } from 'storybook/test'
import { AddIcon, ButtonSizeRow, buttonArgs } from './button-fixtures.tsx'

const meta = {
  title: 'Primitives/Button/Sizes',
  component: Button,
  tags: ['!autodocs'],
  args: { ...buttonArgs, onClick: fn() },
  argTypes: { render: { control: false } },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

const iconOnly = { 'aria-label': 'Add', children: <AddIcon /> }

export const All: Story = {
  tags: ['!test', '!manifest'],
  render: (args) => <ButtonSizeRow {...args} />,
}

export const Xs: Story = { args: { size: 'xs' } }

export const Sm: Story = { args: { size: 'sm' } }

export const Lg: Story = { args: { size: 'lg' } }

export const Xl: Story = { args: { size: 'xl' } }

export const IconXs: Story = { args: { ...iconOnly, size: 'icon-xs' } }

export const IconSm: Story = { args: { ...iconOnly, size: 'icon-sm' } }

export const Icon: Story = { args: { ...iconOnly, size: 'icon' } }

export const IconLg: Story = { args: { ...iconOnly, size: 'icon-lg' } }

export const IconXl: Story = { args: { ...iconOnly, size: 'icon-xl' } }

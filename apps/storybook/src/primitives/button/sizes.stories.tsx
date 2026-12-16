import { PlusIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { buttonArgs } from './button-fixtures.ts'

const textSizes = ['xs', 'sm', 'default', 'lg', 'xl'] as const
const iconSizes = ['icon-xs', 'icon-sm', 'icon', 'icon-lg', 'icon-xl'] as const

const meta = {
  title: 'Primitives/Button/Sizes',
  component: Button,
  tags: ['!autodocs'],
  args: buttonArgs,
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

const iconOnly = { children: <PlusIcon />, 'aria-label': 'Add' }

export const AllSizes: Story = {
  tags: ['!test', '!manifest'],
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {textSizes.map((size) => (
        <Button {...args} key={size} size={size}>
          {size}
        </Button>
      ))}
      {iconSizes.map((size) => (
        <Button {...args} aria-label={`Add (${size})`} key={size} size={size}>
          <PlusIcon />
        </Button>
      ))}
    </div>
  ),
}

export const ExtraSmall: Story = { args: { size: 'xs' } }

export const Small: Story = { args: { size: 'sm' } }

export const Large: Story = { args: { size: 'lg' } }

export const ExtraLarge: Story = { args: { size: 'xl' } }

export const IconExtraSmall: Story = { args: { ...iconOnly, size: 'icon-xs' } }

export const IconSmall: Story = { args: { ...iconOnly, size: 'icon-sm' } }

export const Icon: Story = { args: { ...iconOnly, size: 'icon' } }

export const IconLarge: Story = { args: { ...iconOnly, size: 'icon-lg' } }

export const IconExtraLarge: Story = { args: { ...iconOnly, size: 'icon-xl' } }

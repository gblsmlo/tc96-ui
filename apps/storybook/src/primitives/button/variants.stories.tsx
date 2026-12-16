import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { buttonArgs, variants } from './button-fixtures.ts'

const meta = {
  title: 'Primitives/Button/Variants',
  component: Button,
  tags: ['!autodocs'],
  args: buttonArgs,
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const AllVariants: Story = {
  tags: ['!test', '!manifest'],
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Button {...args} key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
}

export const Secondary: Story = {
  args: { variant: 'secondary' },
  parameters: {
    docs: {
      description: {
        story: 'Choose it for an action that sits beside a primary one.',
      },
    },
  },
}

export const Outline: Story = {
  args: { variant: 'outline' },
  parameters: {
    docs: {
      description: {
        story:
          'Choose it for a secondary action on a surface that already has a filled button.',
      },
    },
  },
}

export const Destructive: Story = {
  args: { variant: 'destructive' },
  parameters: {
    docs: {
      description: {
        story: 'Choose it for the action that confirms something irreversible.',
      },
    },
  },
}

export const DestructiveOutline: Story = {
  args: { variant: 'destructive-outline' },
  parameters: {
    docs: {
      description: {
        story:
          'Choose it for an irreversible action that is offered, not yet confirmed.',
      },
    },
  },
}

export const Ghost: Story = {
  args: { variant: 'ghost' },
  parameters: {
    docs: {
      description: {
        story:
          'Choose it inside toolbars and rows, where a border would add noise.',
      },
    },
  },
}

export const Link: Story = {
  args: { variant: 'link' },
  parameters: {
    docs: {
      description: {
        story: 'Choose it for an action that reads as inline text.',
      },
    },
  },
}

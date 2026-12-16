import { CaretDownIcon, FloppyDiskIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { buttonArgs } from './button-fixtures.ts'

const meta = {
  title: 'Primitives/Button/Layouts',
  component: Button,
  tags: ['!autodocs'],
  args: buttonArgs,
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const IconBeforeLabel: Story = {
  args: {
    children: (
      <>
        <FloppyDiskIcon />
        Save
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'The icon sits before the label. Choose it when the icon names the action.',
      },
    },
  },
}

export const IconAfterLabel: Story = {
  args: {
    children: (
      <>
        Save
        <CaretDownIcon />
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'The icon sits after the label. Choose it when the icon announces what follows, such as a menu or a next step.',
      },
    },
  },
}

export const NarrowContainer: Story = {
  args: { children: 'Save the changes and notify every member of the team' },
  parameters: {
    docs: {
      description: {
        story: 'The label stays on one line and runs past the container.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 160 }}>
        <Story />
      </div>
    ),
  ],
}

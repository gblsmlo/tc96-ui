import type { Meta, StoryObj } from '@storybook/react-vite'
import { Collection } from '@tc96/patterns'
import { metaComponent } from '../../test-utils/meta-component'
import { EntriesCollection } from './fixtures/entries'

const meta = {
  component: metaComponent(Collection),
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-[1440px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 700 } },
    layout: 'padded',
  },
  render: () => <EntriesCollection />,
  tags: ['autodocs'],
  title: 'Patterns/Collection',
} satisfies Meta<typeof EntriesCollection>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

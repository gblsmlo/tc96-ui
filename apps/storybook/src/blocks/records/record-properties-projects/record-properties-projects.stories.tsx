import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPropertiesProjects1 } from '@tc96/blocks/records/record-properties-projects/record-properties-projects-1/record-properties-projects-1'
import { fn } from 'storybook/test'
import { recordPropertiesProjects1 } from '../fixtures/record-properties-domains.ts'
import { recordPropertiesProjects1PtBr } from '../../../vocabulary/pt-br/blocks/records/record-properties-projects/record-properties-projects-1.ts'

const meta = {
  args: {
    ...recordPropertiesProjects1PtBr,
    ...recordPropertiesProjects1,
    locale: 'pt-BR',
    onValueChange: fn(),
  },
  component: RecordPropertiesProjects1,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Records/Record Properties Projects',
} satisfies Meta<typeof RecordPropertiesProjects1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordPropertiesProjects1',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
  tags: ['!dev'],
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProjectsRecordProperties } from '@tc96/ui/blocks/application/record-properties/projects'
import { fn } from 'storybook/test'
import { projectsRecordProperties } from '../fixtures/domains.ts'

const meta = {
  args: { ...projectsRecordProperties, onValueChange: fn() },
  component: ProjectsRecordProperties,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Properties/Projects',
} satisfies Meta<typeof ProjectsRecordProperties>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Projects',
}

export const WithoutLabelIcons: Story = {
  args: { labelIcons: false },
  name: 'Without label icons',
}

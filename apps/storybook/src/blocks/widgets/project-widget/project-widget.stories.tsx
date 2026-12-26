import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProjectWidget1 as ProjectWidget1Block } from '@tc96/blocks/widgets/project-widget/project-widget-1'
import { ProjectWidget2 as ProjectWidget2Block } from '@tc96/blocks/widgets/project-widget/project-widget-2'
import { fn } from 'storybook/test'
import { projectWidget1PtBr } from './fixtures/project-widget-1-texts.ts'
import { projectWidget1Args } from './fixtures/project-widget-1.ts'
import { projectWidget2PtBr } from './fixtures/project-widget-2-texts.ts'
import { projectWidget2Args } from './fixtures/project-widget-2.ts'

const meta = {
  component: ProjectWidget1Block,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  subcomponents: {
    ProjectWidget2: ProjectWidget2Block,
  },
  title: 'Blocks/Widgets/Project',
} satisfies Meta<typeof ProjectWidget1Block>

export default meta

export const ProjectWidget1: StoryObj<typeof ProjectWidget1Block> = {
  args: projectWidget1Args,
  name: 'ProjectWidget1',
  render: (args) => <ProjectWidget1Block {...projectWidget1PtBr} {...args} />,
}

export const ProjectWidget2: StoryObj<typeof ProjectWidget2Block> = {
  args: { ...projectWidget2Args, onMilestoneOpen: fn() },
  name: 'ProjectWidget2',
  render: (args) => <ProjectWidget2Block {...projectWidget2PtBr} {...args} />,
}

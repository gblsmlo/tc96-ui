import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProjectStart1 as ProjectStart1Block } from '@tc96/blocks/application/project-start/project-start-1'
import { fn } from 'storybook/test'
import { projectStart1PtBr } from '../../../vocabulary/pt-br/blocks/application/project-start/project-start-1.ts'
import { templates } from './fixtures/project-start-1.ts'

const meta = {
  component: ProjectStart1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Project Start',
} satisfies Meta<typeof ProjectStart1Block>

export default meta

export const ProjectStart1: StoryObj<typeof ProjectStart1Block> = {
  args: {
    ...projectStart1PtBr,
    onCreate: fn(),
    onImport: fn(),
    onTemplate: fn(),
    templates,
  },
  name: 'ProjectStart1',
}

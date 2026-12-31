import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProjectStart1 as ProjectStart1Block } from '@tc96/blocks/application/project-start/project-start-1'
import { fn } from 'storybook/test'
import { templates } from './fixtures/project-start-1.ts'
import { projectStart1Labels } from '@tc96/locales/pt-BR/blocks/application/project-start'

const meta = {
  component: ProjectStart1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Project Start',
} satisfies Meta<typeof ProjectStart1Block>

export default meta

export const ProjectStart1: StoryObj<typeof ProjectStart1Block> = {
  args: {
    labels: projectStart1Labels,
    onCreate: fn(),
    onImport: fn(),
    onTemplate: fn(),
    templates,
  },
  name: 'ProjectStart1',
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { Jobs1 as Jobs1Block } from '@tc96/blocks/application/jobs/jobs-1'
import { fn } from 'storybook/test'
import { jobs } from './fixtures/jobs-1.ts'
import { jobs1Labels } from '@tc96/locales/pt-BR/blocks/application/jobs'

const meta = {
  component: Jobs1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Jobs',
} satisfies Meta<typeof Jobs1Block>

export default meta

export const Jobs1: StoryObj<typeof Jobs1Block> = {
  args: {
    jobs,
    onApply: fn(),
    onSaveChange: fn(),
    saved: ['data'],
  },
  name: 'Jobs1',
  render: (args) => (
    <Jobs1Block labels={jobs1Labels} locale="pt-BR" {...args} />
  ),
}

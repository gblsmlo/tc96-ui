import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogProjects1 as RecordDialogProjects1Block } from '@tc96/blocks/application/record-dialog/projects/record-dialog-projects-1'
import { fn } from 'storybook/test'
import {
  recordDialogProjects1People,
  recordDialogProjects1Repos,
} from '../fixtures/record-dialog-projects-1.ts'
import { recordDialogProjects1PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/projects/record-dialog-projects-1.ts'

const meta = {
  args: {
    ...recordDialogProjects1PtBr,
    labels: { ...recordDialogProjects1PtBr.labels, titleAncestor: 'Lemind' },
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    people: recordDialogProjects1People,
    repos: recordDialogProjects1Repos,
  },
  component: RecordDialogProjects1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Record Dialog/Projects',
} satisfies Meta<typeof RecordDialogProjects1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordDialogProjects1: Story = {
  name: 'RecordDialogProjects1',
}

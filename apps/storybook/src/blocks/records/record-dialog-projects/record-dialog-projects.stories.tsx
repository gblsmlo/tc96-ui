import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogProjects1 as RecordDialogProjects1Block } from '@tc96/blocks/records/record-dialog-projects/record-dialog-projects-1'
import { RecordDialogProjects2 as RecordDialogProjects2Block } from '@tc96/blocks/records/record-dialog-projects/record-dialog-projects-2'
import { fn } from 'storybook/test'
import {
  recordDialogProjects1People,
  recordDialogProjects1Repos,
} from '../fixtures/record-dialog-projects-1.ts'
import { projectDependents, projectPeople } from './fixtures/project-records.ts'
import { recordDialogProjects1PtBr } from './fixtures/record-dialog-projects-1-texts.ts'
import { recordDialogProjects2PtBr } from './fixtures/record-dialog-projects-2-texts.ts'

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
  id: 'blocks-records-projects-dialog',
  parameters: { layout: 'padded' },
  subcomponents: {
    RecordDialogProjects2: RecordDialogProjects2Block,
  },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Projects',
} satisfies Meta<typeof RecordDialogProjects1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordDialogProjects1: Story = {
  name: 'RecordDialogProjects1',
}

const dialogArgs = {
  locale: 'pt-BR',
  onCreate: fn(),
  onOpenChange: fn(),
  open: true,
  timeZone: 'America/Sao_Paulo',
  titleAncestor: 'Aplicativo do cliente',
  today: '2026-12-26',
}

export const RecordDialogProjects2: StoryObj<
  typeof RecordDialogProjects2Block
> = {
  args: {
    ...dialogArgs,
    affected: projectDependents,
    currentOn: '2027-01-25',
    defaultValues: {
      targetOn: '2027-02-08',
      reason: 'Exigência da loja',
    },
    moves: 2,
    options: { approverId: projectPeople },
  },
  name: 'RecordDialogProjects2',
  render: (args) => (
    <RecordDialogProjects2Block {...args} {...recordDialogProjects2PtBr} />
  ),
}

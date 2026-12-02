import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupActivity2 } from '@tc96/ui/blocks/application/record-group/activity/record-group-activity-2'
import { fn } from 'storybook/test'
import {
  noteFilters,
  noteSortOptions,
  notes,
  notesLabels,
  notesNow,
} from '../../fixtures/notes.ts'
import { shellDecorators, shellFilter } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    filter: shellFilter(noteFilters, noteSortOptions),
    labels: notesLabels,
    locale: 'pt-BR',
    notes,
    now: new Date(notesNow),
    onAdd: fn(),
    onOpenNote: fn(),
    onViewAll: fn(),
  },
  component: RecordGroupActivity2,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Activity/RecordGroupActivity2',
} satisfies Meta<typeof RecordGroupActivity2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupActivity2',
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialog7 } from '@tc96/ui/blocks/application/record-dialog/record-dialog-7'
import { fn } from 'storybook/test'
import {
  recordDialog7People,
  recordDialog7Repos,
} from '../../fixtures/record-dialog-7.ts'

const meta = {
  args: {
    labels: { titleAncestor: 'Lemind' },
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    people: recordDialog7People,
    repos: recordDialog7Repos,
  },
  component: RecordDialog7,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Record Dialog/Projects/RecordDialog7',
} satisfies Meta<typeof RecordDialog7>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialog7',
}

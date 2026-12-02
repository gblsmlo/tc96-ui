import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupDetails1 } from '@tc96/ui/blocks/application/record-group/details/record-group-details-1'
import { fn } from 'storybook/test'
import {
  contactDetails,
  detailsFields,
  detailsLabels,
} from '../../fixtures/details.ts'
import { shellDecorators } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    fields: detailsFields(contactDetails),
    labels: detailsLabels,
    locale: 'pt-BR',
    onFieldChange: fn(),
    timeZone: 'UTC',
  },
  component: RecordGroupDetails1,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Details/RecordGroupDetails1',
} satisfies Meta<typeof RecordGroupDetails1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupDetails1',
}

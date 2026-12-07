import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  detailsRecordGroupSchema,
  financeRecordGroupSchema,
  indicatorsRecordGroupSchema,
  infoRecordGroupSchema,
  leadRecordGroupSchema,
  propertiesRecordGroupSchema,
  RecordGroup1,
  scheduleRecordGroupSchema,
} from '@tc96/ui/blocks/application/record-group/record-group-1'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  recordGroupArgs,
  recordGroupArgTypes,
  recordGroupDecorators,
  statefulRender,
} from './record-group-story.tsx'
import {
  detailsValue,
  financeFieldsValue,
  indicatorsValue,
  infoValue,
  leadFieldsValue,
  owners,
  propertiesValue,
  scheduleValue,
} from './record-group-values.ts'

const meta = {
  args: {
    ...recordGroupArgs,
    schema: detailsRecordGroupSchema,
    value: detailsValue,
  },
  argTypes: recordGroupArgTypes,
  component: RecordGroup1,
  decorators: recordGroupDecorators,
  parameters: { layout: 'centered' },
  render: statefulRender(RecordGroup1),
  title: 'Blocks/Application/Record Group/RecordGroup1',
} satisfies Meta<typeof RecordGroup1>

export default meta

type Story = StoryObj<typeof meta>

export const Details: Story = {
  args: { options: { owner: owners } },
}

export const Finance: Story = {
  args: { schema: financeRecordGroupSchema, value: financeFieldsValue },
}

export const Indicators: Story = {
  args: { schema: indicatorsRecordGroupSchema, value: indicatorsValue },
}

export const Lead: Story = {
  args: { schema: leadRecordGroupSchema, value: leadFieldsValue },
}

export const Properties: Story = {
  args: {
    options: { owner: owners },
    schema: propertiesRecordGroupSchema,
    value: propertiesValue,
  },
}

export const Schedule: Story = {
  args: {
    schema: scheduleRecordGroupSchema,
    value: scheduleValue,
  },
}

export const Info: Story = {
  args: {
    options: { createdBy: owners },
    schema: infoRecordGroupSchema,
    timeZone: 'America/Sao_Paulo',
    value: infoValue,
  },
}

export const ScheduleCalendarsReadInPortuguese: Story = {
  ...Schedule,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    for (const name of [/^Início: /, /^Vencimento: /]) {
      await userEvent.click(canvas.getByRole('button', { name }))
      const grid = await screen.findByRole('grid')
      await expect(grid).toHaveAccessibleName('novembro 2026')
      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(screen.queryByRole('grid')).toBeNull())
    }
  },
  tags: ['!dev', '!autodocs'],
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  recordGroup1DetailsSchema,
  recordGroup1FinanceSchema,
  recordGroup1IndicatorsSchema,
  recordGroup1InfoSchema,
  recordGroup1LeadSchema,
  recordGroup1PropertiesSchema,
  RecordGroup1,
  recordGroup1ScheduleSchema,
} from '@tc96/blocks/application/record-group/record-group-1'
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
    schema: recordGroup1DetailsSchema,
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
  args: { schema: recordGroup1FinanceSchema, value: financeFieldsValue },
}

export const Indicators: Story = {
  args: { schema: recordGroup1IndicatorsSchema, value: indicatorsValue },
}

export const Lead: Story = {
  args: { schema: recordGroup1LeadSchema, value: leadFieldsValue },
}

export const Properties: Story = {
  args: {
    options: { owner: owners },
    schema: recordGroup1PropertiesSchema,
    value: propertiesValue,
  },
}

export const Schedule: Story = {
  args: {
    schema: recordGroup1ScheduleSchema,
    value: scheduleValue,
  },
}

export const Info: Story = {
  args: {
    options: { createdBy: owners },
    schema: recordGroup1InfoSchema,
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

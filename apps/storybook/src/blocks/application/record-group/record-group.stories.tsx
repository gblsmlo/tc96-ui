import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  recordGroup1DetailsSchema,
  recordGroup1FinanceSchema,
  recordGroup1IndicatorsSchema,
  recordGroup1InfoSchema,
  recordGroup1LeadSchema,
  recordGroup1PropertiesSchema,
  RecordGroup1 as RecordGroup1Block,
  recordGroup1ScheduleSchema,
} from '@tc96/blocks/application/record-group/record-group-1'
import { expect, screen, userEvent, waitFor, within, fn } from 'storybook/test'
import {
  recordGroupArgs,
  recordGroupArgTypes,
  recordGroupDecorators,
  StatefulRecordGroup,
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
  activityValue,
  automationValue,
  documentsValue,
  financeListValue,
  leadListValue,
  metricsValue,
} from './record-group-values.ts'
import {
  recordGroup2ActivitySchema,
  recordGroup2AutomationSchema,
  recordGroup2DocumentsSchema,
  recordGroup2FinanceSchema,
  recordGroup2LeadSchema,
  RecordGroup2 as RecordGroup2Block,
} from '@tc96/blocks/application/record-group/record-group-2'
import {
  recordGroup3MetricsSchema,
  RecordGroup3 as RecordGroup3Block,
} from '@tc96/blocks/application/record-group/record-group-3'

const meta = {
  argTypes: recordGroupArgTypes,
  component: RecordGroup1Block,
  decorators: recordGroupDecorators,
  parameters: { layout: 'centered' },
  subcomponents: {
    RecordGroup2: RecordGroup2Block,
    RecordGroup3: RecordGroup3Block,
  },
  title: 'Blocks/Application/Record Group',
} satisfies Meta<typeof RecordGroup1Block>

export default meta

type RecordGroup1Story = StoryObj<typeof RecordGroup1Block>

const recordGroup1Story = {
  args: {
    ...recordGroupArgs,
    schema: recordGroup1DetailsSchema,
    value: detailsValue,
  },
  render: (args) => (
    <StatefulRecordGroup args={args} block={RecordGroup1Block} />
  ),
} satisfies RecordGroup1Story

export const RecordGroup1: RecordGroup1Story = {
  ...recordGroup1Story,
  args: { ...recordGroup1Story.args, options: { owner: owners } },
  name: 'RecordGroup1',
}

export const RecordGroup1Finance: RecordGroup1Story = {
  ...recordGroup1Story,
  args: {
    ...recordGroup1Story.args,
    schema: recordGroup1FinanceSchema,
    value: financeFieldsValue,
  },
  tags: ['!dev'],
}

export const RecordGroup1Indicators: RecordGroup1Story = {
  ...recordGroup1Story,
  args: {
    ...recordGroup1Story.args,
    schema: recordGroup1IndicatorsSchema,
    value: indicatorsValue,
  },
  tags: ['!dev'],
}

export const RecordGroup1Lead: RecordGroup1Story = {
  ...recordGroup1Story,
  args: {
    ...recordGroup1Story.args,
    schema: recordGroup1LeadSchema,
    value: leadFieldsValue,
  },
  tags: ['!dev'],
}

export const RecordGroup1Properties: RecordGroup1Story = {
  ...recordGroup1Story,
  args: {
    ...recordGroup1Story.args,
    options: { owner: owners },
    schema: recordGroup1PropertiesSchema,
    value: propertiesValue,
  },
  tags: ['!dev'],
}

export const RecordGroup1Schedule: RecordGroup1Story = {
  ...recordGroup1Story,
  args: {
    ...recordGroup1Story.args,
    schema: recordGroup1ScheduleSchema,
    value: scheduleValue,
  },
  tags: ['!dev'],
}

export const RecordGroup1Info: RecordGroup1Story = {
  ...recordGroup1Story,
  args: {
    ...recordGroup1Story.args,
    options: { createdBy: owners },
    schema: recordGroup1InfoSchema,
    timeZone: 'America/Sao_Paulo',
    value: infoValue,
  },
  tags: ['!dev'],
}

export const ScheduleCalendarsReadInPortuguese: RecordGroup1Story = {
  ...RecordGroup1Schedule,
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

type RecordGroup2Story = StoryObj<typeof RecordGroup2Block>

const recordGroup2Story = {
  args: {
    ...recordGroupArgs,
    onAdd: fn(),
    onItemAction: fn(),
    onItemOpen: fn(),
    onViewAll: fn(),
    schema: recordGroup2ActivitySchema,
    value: activityValue,
  },
  render: (args) => (
    <StatefulRecordGroup args={args} block={RecordGroup2Block} />
  ),
} satisfies RecordGroup2Story

export const RecordGroup2: RecordGroup2Story = {
  ...recordGroup2Story,
  name: 'RecordGroup2',
}

export const RecordGroup2Automation: RecordGroup2Story = {
  ...recordGroup2Story,
  args: {
    ...recordGroup2Story.args,
    onAdd: undefined,
    onViewAll: undefined,
    schema: recordGroup2AutomationSchema,
    value: automationValue,
  },
  tags: ['!dev'],
}

export const RecordGroup2Documents: RecordGroup2Story = {
  ...recordGroup2Story,
  args: {
    ...recordGroup2Story.args,
    schema: recordGroup2DocumentsSchema,
    value: documentsValue,
  },
  tags: ['!dev'],
}

export const RecordGroup2Finance: RecordGroup2Story = {
  ...recordGroup2Story,
  args: {
    ...recordGroup2Story.args,
    schema: recordGroup2FinanceSchema,
    value: financeListValue,
  },
  tags: ['!dev'],
}

export const RecordGroup2Lead: RecordGroup2Story = {
  ...recordGroup2Story,
  args: {
    ...recordGroup2Story.args,
    schema: recordGroup2LeadSchema,
    value: leadListValue,
  },
  tags: ['!dev'],
}

export const RecordGroup3: StoryObj<typeof RecordGroup3Block> = {
  args: {
    ...recordGroupArgs,
    schema: recordGroup3MetricsSchema,
    value: metricsValue,
  },
  name: 'RecordGroup3',
  render: (args) => (
    <StatefulRecordGroup args={args} block={RecordGroup3Block} />
  ),
}

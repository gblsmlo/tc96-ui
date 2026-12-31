import type { Meta, StoryObj } from '@storybook/react-vite'
import { TasksSummary1 } from '@tc96/blocks/summary'
import { tasksSummary1Value } from './fixtures/tasks-summary-1'
import { tasksSummary1Schema } from '@tc96/blocks/summary/tasks-summary/tasks-summary-1'
import { withTexts } from '@tc96/core/texts'
import { tasksSummary1Texts } from '@tc96/locales/pt-BR/blocks/summary/tasks-summary'

const meta = {
  component: TasksSummary1,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-7xl">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Summary/Tasks',
} satisfies Meta<typeof TasksSummary1>

export default meta

export const Default: StoryObj<typeof TasksSummary1> = {
  args: {
    format: { locale: 'pt-BR' },
    now: new Date('2026-12-10T17:30:00.000Z'),
    schema: withTexts(tasksSummary1Schema, tasksSummary1Texts),
    timeZone: 'America/Sao_Paulo',
    value: tasksSummary1Value,
  },
  name: 'TasksSummary1',
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { FinanceSummary1 } from '@tc96/blocks/summary'
import { financeSummary1Value } from './fixtures/finance-summary-1'
import { financeSummary1PtBr } from './fixtures/finance-summary-1-schema'

const meta = {
  component: FinanceSummary1,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-7xl">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Summary/Finance',
} satisfies Meta<typeof FinanceSummary1>

export default meta

export const Default: StoryObj<typeof FinanceSummary1> = {
  args: {
    format: { currency: 'BRL', locale: 'pt-BR' },
    now: new Date('2026-12-10T17:30:00.000Z'),
    schema: financeSummary1PtBr,
    timeZone: 'America/Sao_Paulo',
    value: financeSummary1Value,
  },
  name: 'FinanceSummary1',
}

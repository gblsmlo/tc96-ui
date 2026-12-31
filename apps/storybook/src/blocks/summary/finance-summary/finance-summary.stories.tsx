import type { Meta, StoryObj } from '@storybook/react-vite'
import { FinanceSummary1 } from '@tc96/blocks/summary'
import { financeSummary1Value } from './fixtures/finance-summary-1'
import { financeSummary1Schema } from '@tc96/blocks/summary/finance-summary/finance-summary-1'
import { withTexts } from '@tc96/core/texts'
import { financeSummary1Texts } from '@tc96/locales/pt-BR/blocks/summary/finance-summary'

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
    schema: withTexts(financeSummary1Schema, financeSummary1Texts),
    timeZone: 'America/Sao_Paulo',
    value: financeSummary1Value,
  },
  name: 'FinanceSummary1',
}

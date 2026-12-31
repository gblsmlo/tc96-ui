import type { Meta, StoryObj } from '@storybook/react-vite'
import { LegalSummary1 } from '@tc96/blocks/summary'
import { legalSummary1Value } from './fixtures/legal-summary-1'
import { legalSummary1Schema } from '@tc96/blocks/summary/legal-summary/legal-summary-1'
import { withTexts } from '@tc96/core/texts'
import { legalSummary1Texts } from '@tc96/locales/pt-BR/blocks/summary/legal-summary'

const meta = {
  component: LegalSummary1,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-7xl">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Summary/Legal',
} satisfies Meta<typeof LegalSummary1>

export default meta

export const Default: StoryObj<typeof LegalSummary1> = {
  args: {
    format: { locale: 'pt-BR' },
    now: new Date('2026-12-10T17:30:00.000Z'),
    schema: withTexts(legalSummary1Schema, legalSummary1Texts),
    timeZone: 'America/Sao_Paulo',
    value: legalSummary1Value,
  },
  name: 'LegalSummary1',
}

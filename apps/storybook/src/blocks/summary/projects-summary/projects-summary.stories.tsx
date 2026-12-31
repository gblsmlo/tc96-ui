import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProjectsSummary1 } from '@tc96/blocks/summary'
import { projectsSummary1Value } from './fixtures/projects-summary-1'
import { projectsSummary1Schema } from '@tc96/blocks/summary/projects-summary/projects-summary-1'
import { withTexts } from '@tc96/core/texts'
import { projectsSummary1Texts } from '@tc96/locales/pt-BR/blocks/summary/projects-summary'

const meta = {
  component: ProjectsSummary1,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-7xl">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Summary/Projects',
} satisfies Meta<typeof ProjectsSummary1>

export default meta

export const Default: StoryObj<typeof ProjectsSummary1> = {
  args: {
    format: { currency: 'BRL', locale: 'pt-BR' },
    now: new Date('2026-12-10T17:30:00.000Z'),
    schema: withTexts(projectsSummary1Schema, projectsSummary1Texts),
    timeZone: 'America/Sao_Paulo',
    value: projectsSummary1Value,
  },
  name: 'ProjectsSummary1',
}

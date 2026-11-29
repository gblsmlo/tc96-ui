import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createRecordGroupLead1Catalog,
  RecordGroupLead1 as RecordGroupLead1Block,
} from '@tc96/ui/blocks/application/record-group/lead/record-group-lead-1'
import { useState } from 'react'
import { expect, within } from 'storybook/test'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
} from '../../fixtures/shell.tsx'
import {
  initialStage,
  stageCatalogLabels,
  stageLabels,
  stageLink,
} from '../../fixtures/stage.ts'

const stageCatalog = createRecordGroupLead1Catalog(stageCatalogLabels)

function Stage(controls: Readonly<ShellControls>) {
  const [stage, setStage] = useState(initialStage)

  return (
    <RecordGroupLead1Block
      catalog={stageCatalog}
      labels={stageLabels}
      link={stageLink}
      onRecordChange={(changes) =>
        setStage((current) => ({ ...current, ...changes }))
      }
      record={stage}
      {...shellProps(controls, undefined)}
    />
  )
}

const meta = {
  args: { ...shellArgs, add: false, filter: false, viewAll: false },
  argTypes: {
    ...shellArgTypes,
    empty: { table: { disable: true } },
    filter: { table: { disable: true } },
  },
  component: Stage,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Lead/RecordGroupLead1',
} satisfies Meta<typeof Stage>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupLead1: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Holds the work of the current lead stage in one property group with no count: two editable selects (interest and urgency) followed by a link to a record the stage produced, such as the scheduled appointment. The record comes in as props and edits leave through `onRecordChange`; the link row renders only when `link` (`href`, `label`, `meta`) is passed. The interest and urgency options come from the catalog the block exports (`createRecordGroupLead1Catalog`). The standard header actions are off here and each comes back with its prop.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const stage = within(
      within(canvasElement).getByRole('region', { name: 'Novo Lead' }),
    )

    await expect(stage.getByText('Sem urgência')).toBeVisible()
    await expect(
      stage.getByRole('link', {
        name: 'Consulta inicial Agendada · 14 out às 10:00',
      }),
    ).toHaveAttribute('href', '#/agenda/consulta-inicial')
  },
}

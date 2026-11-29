import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupAutomation1 as RecordGroupAutomation1Block } from '@tc96/ui/blocks/application/record-group/automation/record-group-automation-1'
import { useState } from 'react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { sleep } from '../../../../../test-utils/sleep'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
} from '../../fixtures/shell.tsx'
import { recordTriggers, triggerLabels } from '../../fixtures/triggers.ts'

interface TriggersControls extends ShellControls {
  onRun: (id: string) => void
}

function RecordTriggers({ onRun, ...controls }: Readonly<TriggersControls>) {
  const [runningId, setRunningId] = useState<string | null>(null)

  const run = async (id: string) => {
    if (runningId) return
    onRun(id)
    setRunningId(id)
    await sleep(400)
    setRunningId(null)
  }

  return (
    <RecordGroupAutomation1Block
      labels={triggerLabels}
      onRun={run}
      runningId={runningId}
      triggers={controls.empty || controls.loading ? [] : recordTriggers}
      {...shellProps(controls, undefined)}
    />
  )
}

const meta = {
  args: {
    ...shellArgs,
    add: false,
    filter: false,
    onRun: fn(),
    viewAll: false,
  },
  argTypes: {
    ...shellArgTypes,
    filter: { table: { disable: true } },
    onRun: { table: { disable: true } },
  },
  component: RecordTriggers,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Automation/RecordGroupAutomation1',
} satisfies Meta<typeof RecordTriggers>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupAutomation1: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Commands on the record: each trigger (id, icon and label) is a button row with a circular `IconFrame` as its leading, and the header carries the count. The busy state is controlled by `runningId`, which sets `aria-busy` on that row while the consumer runs the command; `onRun` receives the trigger id. The header actions are off here and each comes back with its prop; the controls also switch the variant and the loading, empty and error states.',
      },
    },
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: /^Ações/ })

    await expect(group).toHaveAccessibleName('Ações 5')
    await expect(
      Array.from(
        group.querySelectorAll('[data-slot="record-group-link"]'),
        (row) => row.textContent,
      ),
    ).toEqual([
      'Gerar contrato',
      'Solicitar documentos',
      'Agendar consulta',
      'Criar contato',
      'Criar Lead',
    ])

    const contract = within(group).getByRole('button', {
      name: 'Gerar contrato',
    })
    await userEvent.click(contract)
    await expect(args.onRun).toHaveBeenCalledWith('contract')
    await waitFor(() => expect(contract).toHaveAttribute('aria-busy', 'true'))
    await waitFor(() => expect(contract).toHaveAttribute('aria-busy', 'false'))
  },
}

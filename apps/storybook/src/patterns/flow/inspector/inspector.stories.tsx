import {
  FlowInspector,
  FlowInspectorDetails,
  FlowInspectorLogs,
  FlowInspectorStatus,
  type FlowLogFilter,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { flowInspectorLabels } from '../fixtures/flow-texts.ts'
import {
  flowInspectorControls,
  lastRun,
  logEntries,
  stepDetails,
  testRunStats,
} from './inspector-fixtures'

const meta = preview.meta({
  args: {
    badge: 'Visualizando',
    labels: flowInspectorLabels,
    onClose: fn(),
    onTabChange: fn(),
    open: true,
    tab: 'build',
    title: 'Enviar cobrança',
  },
  component: FlowInspector,
  parameters: {
    controls: flowInspectorControls,
    docs: { story: { height: '640px', inline: false } },
  },
  render: function Render({ onClose, onTabChange, ...args }) {
    const [open, setOpen] = useState(args.open)
    const [tab, setTab] = useState(args.tab)
    const [filter, setFilter] = useState<FlowLogFilter>('all')
    return (
      <>
        {open ? null : (
          <div className="flex items-center justify-center">
            <Button onClick={() => setOpen(true)} variant="outline">
              Ver passo
            </Button>
          </div>
        )}
        <FlowInspector
          {...args}
          build={<FlowInspectorDetails items={stepDetails} />}
          logs={
            <FlowInspectorLogs
              entries={
                filter === 'all'
                  ? logEntries
                  : logEntries.filter((entry) => entry.stepId === 'send-email')
              }
              filter={filter}
              onFilterChange={setFilter}
            />
          }
          onClose={() => {
            setOpen(false)
            onClose()
          }}
          onTabChange={(next) => {
            setTab(next)
            onTabChange(next)
          }}
          open={open}
          status={
            <FlowInspectorStatus
              {...lastRun}
              stats={testRunStats}
              status="failed"
            />
          }
          tab={tab}
        >
          <Button variant="outline">Editar passo</Button>
          <Button>Próximo passo</Button>
        </FlowInspector>
      </>
    )
  },
  subcomponents: {
    FlowInspectorDetails,
    FlowInspectorLogs,
    FlowInspectorStatus,
  },
  tags: ['autodocs'],
  title: 'Patterns/Flow/Inspector',
})

export const Default = meta.story()

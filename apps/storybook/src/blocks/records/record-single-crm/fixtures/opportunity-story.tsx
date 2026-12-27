import {
  RecordSingleCrm4,
  type RecordSingleCrm4Props,
} from '@tc96/blocks/records/record-single-crm/record-single-crm-4'
import { CrmWidget9 } from '@tc96/blocks/widgets/crm-widget/crm-widget-9'
import { useState } from 'react'
import { crmWidget9PtBr } from '../../../widgets/crm-widget/fixtures/crm-widget-9-texts.ts'
import { StatefulRecordSingle } from '../../shared/record-single/record-single-story.tsx'
import { nextTask } from './crm-record-data.ts'
import { crm4Stages } from './record-single-crm-4.ts'

const day = 86_400_000
const today = Date.parse('2026-11-18')

/** Keeps the stage, the result and the next step of the opportunity in step between the page and its card. */
export function StatefulOpportunity(args: Readonly<RecordSingleCrm4Props>) {
  const [properties, setProperties] = useState(args.properties)
  const [text, setText] = useState(args.notes?.defaultValue)
  const [outcome, setOutcome] = useState(args.outcome)
  const [attention, setAttention] = useState(args.attention)
  const [revision, setRevision] = useState(0)

  const daysToClose = properties?.closeDate
    ? Math.round((Date.parse(properties.closeDate) - today) / day)
    : undefined
  const close = (result: 'lost' | 'won') => {
    setOutcome(result)
    setAttention([])
  }

  return (
    <StatefulRecordSingle
      args={{
        ...args,
        attention,
        onAttentionAction: (id, action) => {
          if (action === 'complete') setAttention([])
          args.onAttentionAction?.(id, action)
        },
        moreActions: args.moreActions?.filter(
          ({ id }) => id !== 'lose' || !outcome,
        ),
        onMoreAction: (id) => {
          if (id === 'lose') close('lost')
          args.onMoreAction?.(id)
        },
        onNextStepAdd: () => {
          setAttention([nextTask])
          args.onNextStepAdd?.()
        },
        notes: {
          ...args.notes,
          defaultValue: text,
          onValueChange: (next) => {
            setText(next)
            args.notes?.onValueChange?.(next)
          },
        },
        onPropertiesChange: (next, details) => {
          setProperties(next)
          args.onPropertiesChange?.(next, details)
        },
        outcome,
        properties,
        summary: (
          <CrmWidget9
            {...crmWidget9PtBr}
            onAdvance={(stage) => {
              setProperties((current) => current && { ...current, stage })
              setRevision(revision + 1)
            }}
            onWin={() => close('won')}
            outcome={outcome}
            pending={args.pending}
            stage={properties?.stage ?? ''}
            stages={crm4Stages}
            stats={[
              {
                id: 'inStage',
                label: 'Na etapa',
                value: revision > 0 ? '0 dias' : '5 dias',
              },
              ...(outcome || daysToClose === undefined
                ? []
                : [
                    {
                      id: 'close',
                      label: daysToClose < 0 ? 'Atraso' : 'Para fechar',
                      value: `${Math.abs(daysToClose)} dias`,
                    },
                  ]),
            ]}
            title="Andamento"
          />
        ),
      }}
      block={RecordSingleCrm4}
      key={revision}
      record="opportunity"
    />
  )
}

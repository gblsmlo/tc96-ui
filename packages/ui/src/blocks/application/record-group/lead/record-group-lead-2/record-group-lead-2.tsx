import { enVocabularyLabels } from '@tc96/ui/lib/vocabulary'

;('use client')

import { FunnelIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/ui/icon-frame'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupLink } from '@tc96/ui/patterns/records/group/composition/record-group-link/record-group-link'
import { type RenderLink, renderAnchor } from '@tc96/ui/render-anchor'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { recordGroupShell } from '../../shared/record-group-shell'
import { RecordGroupStatusMeta } from '../../shared/record-group-status-meta'
import { recordGroupStatusTones, recordGroupToneColor } from '../../shared/tone'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
} from '../../shared/types'

export type RecordGroupLead2Status = 'lost' | 'open' | 'won'

export interface RecordGroupLead2Entry {
  /** Destination of the lead. */
  href: string
  /** Stable id of the lead. */
  id: string
  /** Name of the lead. */
  name: string
  /** Owner of the lead, shown muted after the stage. */
  owner?: string
  /** Stage of the lead, shown muted after the name. */
  stage?: string
  /** Open, won or lost; sets the badge label and the tone. */
  status: RecordGroupLead2Status
}

export interface RecordGroupLead2Labels extends RecordGroupBlockLabels {
  status: Record<RecordGroupLead2Status, string>
}

export interface RecordGroupLead2Props extends RecordGroupBlockProps {
  /** Overrides for the default English labels. */
  labels?: Partial<RecordGroupLead2Labels>
  /** Leads to list, already filtered and sorted. */
  leads: readonly RecordGroupLead2Entry[]
  /** Swaps the default anchor for a router link. */
  renderLink?: RenderLink
}

export const defaultRecordGroupLead2Labels: RecordGroupLead2Labels = {
  ...defaultRecordGroupBlockLabels,
  add: 'New lead',
  empty: 'No leads yet',
  loading: 'Loading leads',
  status: {
    lost: enVocabularyLabels.state.lost,
    open: enVocabularyLabels.state.open,
    won: enVocabularyLabels.state.won,
  },
  title: 'Leads',
}

/** The leads of a contact in a `RecordGroup`: one `RecordGroupLink` per lead, led by a funnel `IconFrame` in the status tone, with the name, the muted stage and owner and a status badge. It filters and sorts nothing. */
export function RecordGroupLead2({
  labels: labelsProp,
  leads,
  renderLink = renderAnchor,
  ...props
}: Readonly<RecordGroupLead2Props>) {
  const labels = { ...defaultRecordGroupLead2Labels, ...labelsProp }

  return (
    <RecordGroup {...recordGroupShell(props, labels, leads.length)}>
      {leads.map((lead) => {
        const color = recordGroupToneColor(recordGroupStatusTones[lead.status])
        const detail = [lead.stage, lead.owner].filter(Boolean).join(' · ')

        return (
          <RecordGroupLink
            key={lead.id}
            leading={
              <IconFrame color={color} shape="rounded" size="xs">
                <FunnelIcon aria-hidden="true" />
              </IconFrame>
            }
            meta={
              <RecordGroupStatusMeta
                status={{
                  label: labels.status[lead.status],
                  tone: recordGroupStatusTones[lead.status],
                }}
              />
            }
            render={renderLink(lead.href)}
          >
            {lead.name}
            {detail ? (
              <span className="text-muted-foreground"> {detail}</span>
            ) : null}
          </RecordGroupLink>
        )
      })}
    </RecordGroup>
  )
}

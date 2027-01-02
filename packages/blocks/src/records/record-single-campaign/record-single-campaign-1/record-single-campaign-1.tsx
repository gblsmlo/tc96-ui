'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/records/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import { defaultRecordSingleLabels } from '../../shared/record-single/labels'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordGroupActivity } from '../../shared/record-group/record-group-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleTitle } from '../../shared/record-single/record-single-header'
import {
  type RecordSingleCampaign1Schemas,
  recordSingleCampaign1Schemas,
} from './schema-ui'
import type { RecordSingleCampaign1Props } from './types'

/**
 * The page of one campaign. Under its status, platform, objective and period it has `groups.structure`, one list with the ad sets, each folding its ads (`items`), and the lead forms (`icon: 'form'`), what waits for the user and the activity; the sidebar has `summary` first, then the details, the budget, the destination and the record. A field with no key in its group does not show, so a campaign sends either the page address or the form of its destination. `onAdd` tells the group and, in `structure`, whether an ad set, an ad or a form. `onItemAction` gets the command of the menu of a row; the `actions` of the item name the ones its status allows. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleCampaign1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleCampaign1Props>) {
  const schemas = (schemasProp ??
    recordSingleCampaign1Schemas) as RecordSingleCampaign1Schemas
  const { className, description, pending = false, summary } = props
  const labels = {
    ...defaultRecordSingleLabels,
    ...props.labels,
  }

  if (props.error && !pending) {
    return (
      <RecordSingleError
        className={className}
        labels={labels}
        onRetry={props.onRetry}
      />
    )
  }

  const { attention, feed, group, heading, properties, shell } =
    recordSingleParts(schemas, {
      ...props,
      labels,
    })

  return (
    <SingleShell
      {...shell}
      header={<RecordSingleTitle {...heading} />}
      sidebar={
        <>
          {summary}
          <RecordGroupView {...group('details')} />
          <RecordGroupView {...group('budget')} />
          <RecordGroupView {...group('destination')} />
          <RecordGroupView {...group('record')} defaultOpen={false} />
        </>
      }
    >
      <RecordProperties {...properties} />
      <Separator />
      {description && !pending ? (
        <Text leading="relaxed" render={<p />}>
          {description}
        </Text>
      ) : null}
      <SingleShellSections>
        <RecordGroupView
          {...group('structure')}
          actionsAlign="start"
          chevron="start"
          count={false}
          variant="plain"
        />
        <RecordSingleAttention {...attention} />
        <RecordGroupActivity {...feed} />
      </SingleShellSections>
    </SingleShell>
  )
}

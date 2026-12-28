'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import { defaultRecordSingleLabels } from '../../shared/record-single/labels'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleTitle } from '../../shared/record-single/record-single-header'
import {
  type RecordSingleCampaigns1Schemas,
  recordSingleCampaigns1Schemas,
} from './schema-ui'
import type { RecordSingleCampaigns1Props } from './types'

/**
 * The page of one campaign. Under its status, platform, objective and period it has `groups.structure`, one list with the ad sets, each folding its ads (`items`), and the lead forms (`icon: 'form'`), what waits for the user and the activity; the sidebar has `summary` first, then the details, the budget, the destination and the record. A field with no key in its group does not show, so a campaign sends either the page address or the form of its destination. `onAdd` tells the group and, in `structure`, whether an ad set, an ad or a form. `onItemAction` gets the command of the menu of a row; the `actions` of the item name the ones its status allows. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleCampaigns1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleCampaigns1Props>) {
  const schemas = (schemasProp ??
    recordSingleCampaigns1Schemas) as RecordSingleCampaigns1Schemas
  const {
    activities = [],
    className,
    description,
    onComment,
    onReply,
    pending = false,
    summary,
    title,
    viewer,
  } = props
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

  const { attention, feed, group, properties } = recordSingleParts(schemas, {
    ...props,
    propertiesLabel: labels.properties,
  })

  return (
    <SingleShell
      className={className}
      header={
        <RecordSingleTitle
          loadingLabel={labels.loading}
          pending={pending}
          title={title}
        />
      }
      sidebar={
        <div className="flex flex-col gap-2">
          {summary}
          <RecordGroupView {...group('details')} />
          <RecordGroupView {...group('budget')} />
          <RecordGroupView {...group('destination')} />
          <RecordGroupView {...group('record')} defaultOpen={false} />
        </div>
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
        <RecordSingleAttention {...attention} labels={labels} />
        <RecordSingleActivity
          {...feed}
          collapsible
          count={undefined}
          defaultOpen={false}
          entries={activities}
          foldUpdates={false}
          labels={labels}
          onComment={onComment}
          onReply={onReply}
          schema={schemas.activity}
          viewer={viewer}
        />
      </SingleShellSections>
    </SingleShell>
  )
}

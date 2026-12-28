'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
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
import { CampaignAdSets } from './campaign-ad-sets'
import {
  type RecordSingleCampaigns1Schemas,
  recordSingleCampaigns1Schemas,
} from './schema-ui'
import type { RecordSingleCampaigns1Props } from './types'

/**
 * The page of one campaign. Under its status, platform, objective and period it has the numbers (leads, signed contracts, conversion, spend and costs, already worked out), the ad sets of `adSets` each with the ads of `groups.ads` that name it in `section`, the lead forms, what waits for the user and the activity; the sidebar has the details, the budget, the destination and the record. A field with no key in its group does not show, so a campaign sends either the page address or the form of its destination. `onAdd` tells the group and, in `ads`, whether an ad set or an ad. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleCampaigns1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleCampaigns1Props>) {
  const schemas = (schemasProp ??
    recordSingleCampaigns1Schemas) as RecordSingleCampaigns1Schemas
  const {
    activities = [],
    adSets = [],
    className,
    description,
    onComment,
    onReply,
    pending = false,
    title,
    viewer,
  } = props
  const labels = {
    ...defaultRecordSingleLabels,
    emptyAdSet: 'No ads yet',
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
      <RecordGroupView {...group('metrics')} />
      <CampaignAdSets
        {...group('ads')}
        adSets={adSets}
        emptyAdSet={labels.emptyAdSet}
      />
      <RecordGroupView {...group('forms')} />
      <div className="flex flex-col gap-4 pt-4">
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
      </div>
    </SingleShell>
  )
}

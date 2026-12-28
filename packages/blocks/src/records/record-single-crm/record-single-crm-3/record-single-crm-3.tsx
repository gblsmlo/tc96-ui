'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { CompanyProperty } from '../../shared/record-single/company-property'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleDocuments } from '../../shared/record-single/record-single-documents'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleSummary } from '../../shared/record-single/record-single-summary'
import { RecordSingleHeading } from '../../shared/record-single/record-single-heading'
import { RecordSingleNotes } from '../../shared/record-single/record-single-notes'
import { defaultRecordSingleCrm3Labels } from './labels'
import {
  type RecordSingleCrm3Schemas,
  recordSingleCrm3Schemas,
} from './schema-ui'
import type { RecordSingleCrm3Props } from './types'

/**
 * The page of one person of a sale, which answers how to reach the person and about what. It has who the person is and the channels to reach them, the company, which the list changes or creates and a link icon opens, what waits for the user, the documents, closed, and the activity, with `summary` first in the sidebar, or before the activity when the page is narrow, then the opportunities the person is the main contact of. Under the properties goes the free text about the record (`notes`). It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleCrm3({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleCrm3Props>) {
  const schemas = (schemasProp ??
    recordSingleCrm3Schemas) as RecordSingleCrm3Schemas
  const {
    activities = [],
    className,
    onComment,
    onReply,
    pending = false,
    summary,
    title,
    viewer,
  } = props
  const labels = { ...defaultRecordSingleCrm3Labels, ...props.labels }

  if (props.error && !pending) {
    return (
      <RecordSingleError
        className={className}
        labels={labels}
        onRetry={props.onRetry}
      />
    )
  }

  const { attention, feed, group, icons, properties } = recordSingleParts(
    schemas,
    {
      ...props,
      groups: pending ? undefined : props.groups,
      propertiesLabel: labels.properties,
    },
  )

  const company = props.properties?.company
  const companies = props.propertyOptions?.company
  const companyName =
    companies?.find(({ value }) => value === company)?.label ?? ''

  return (
    <SingleShell
      className={className}
      header={
        <RecordSingleHeading
          avatar
          icons={icons}
          imageUrl={props.imageUrl}
          labels={labels}
          moreActions={props.moreActions}
          onMoreAction={props.onMoreAction}
          pending={pending}
          subtitle={props.subtitle}
          title={title}
        />
      }
      sidebar={
        <div className="flex flex-col gap-2">
          <RecordSingleSummary place="sidebar">{summary}</RecordSingleSummary>
          <RecordGroupView {...group('opportunities')} />
          <RecordGroupView {...group('record')} defaultOpen={false} />
        </div>
      }
    >
      <RecordProperties
        {...properties}
        render={{
          company: ({ onValueChange, property, value }) => (
            <CompanyProperty
              href={company ? props.companyHref?.(company) : undefined}
              icons={properties.icons}
              labels={{
                ...properties.displayLabels,
                select: {
                  ...properties.displayLabels?.select,
                  create: labels.newCompany,
                },
              }}
              linkLabel={labels.openWebsite(companyName)}
              locale={properties.locale}
              onCreate={props.onCompanyCreate}
              onValueChange={
                properties.onValueChange ? onValueChange : undefined
              }
              options={companies}
              property={property}
              renderLink={props.renderLink}
              value={value}
            />
          ),
        }}
      />
      <Separator />
      <RecordSingleNotes
        locale={feed.locale}
        notes={props.notes}
        pending={pending}
      />
      <SingleShellSections>
        <RecordSingleAttention {...attention} labels={labels} />
        <RecordSingleDocuments
          {...group('documents')}
          chevron="start"
          variant="plain"
          viewAllLabel={labels.viewAll}
        />
        <RecordSingleSummary place="body">{summary}</RecordSingleSummary>
        <RecordSingleActivity
          {...feed}
          collapsible
          count={undefined}
          defaultOpen={false}
          entries={pending ? [] : activities}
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

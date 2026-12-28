'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { RichTextEditor } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import { Separator } from '@tc96/primitives/separator'
import { Skeleton } from '@tc96/primitives/skeleton'
import { CompanyProperty } from '../../shared/record-single/company-property'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleDocuments } from '../../shared/record-single/record-single-documents'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleTitle } from '../../shared/record-single/record-single-header'
import { defaultRecordSingleContacts1Labels } from './labels'
import {
  type RecordSingleContacts1Schemas,
  recordSingleContacts1Schemas,
} from './schema-ui'
import type { RecordSingleContacts1Props } from './types'

/**
 * The page of one person. It has, under a line, the free text about the person (`notes`), what waits for the user and the activity, newest first, with only what is new counted in its title and its filters, grouping and sort in the menu of its header, with `summary` first in the sidebar, then the address, the campaigns the person took part in, each with its result, and the documents closed. The company is a property the user chooses in a list, with a link icon after it when `companyHref` gives its page. More activities load in place through `onActivityLoadMore`. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleContacts1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleContacts1Props>) {
  const schemas = (schemasProp ??
    recordSingleContacts1Schemas) as RecordSingleContacts1Schemas
  const {
    activities = [],
    className,
    companyHref,
    notes,
    onComment,
    onReply,
    pending = false,
    summary,
    title,
    viewer,
  } = props
  const labels = { ...defaultRecordSingleContacts1Labels, ...props.labels }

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

  const company = props.properties?.company
  const companies = props.propertyOptions?.company
  const companyName =
    companies?.find(({ value }) => value === company)?.label ?? ''

  const heading = (
    <RecordSingleTitle
      editing={
        props.onTitleChange
          ? { label: labels.title, onChange: props.onTitleChange }
          : undefined
      }
      loadingLabel={labels.loading}
      pending={pending}
      title={title}
    />
  )

  return (
    <SingleShell
      className={className}
      header={heading}
      sidebar={
        <div className="flex flex-col gap-2">
          {summary}
          <RecordGroupView {...group('address')} />
          <RecordGroupView {...group('campaigns')} />
          <RecordSingleDocuments
            {...group('documents')}
            viewAllLabel={labels.viewAll}
          />
          <RecordGroupView {...group('record')} defaultOpen={false} />
        </div>
      }
    >
      <RecordProperties
        {...properties}
        render={{
          company: ({ onValueChange, property, value }) => (
            <CompanyProperty
              href={company ? companyHref?.(company) : undefined}
              icons={properties.icons}
              labels={properties.displayLabels}
              linkLabel={labels.openCompany(companyName)}
              locale={properties.locale}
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
      {pending ? (
        <Skeleton className="h-24 w-full" />
      ) : (
        <RichTextEditor
          aria-label="Notes"
          placeholder="Write about this person, or type '/' for blocks"
          {...notes}
          locale={feed.locale}
          readOnly={!notes?.onValueChange}
        />
      )}
      <SingleShellSections>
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

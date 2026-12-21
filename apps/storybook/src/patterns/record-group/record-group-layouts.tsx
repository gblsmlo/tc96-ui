import {
  CalendarDotsIcon,
  HashIcon,
  ShapesIcon,
  UserIcon,
} from '@phosphor-icons/react'
import {
  DateProperty,
  RecordGroup,
  type RecordGroupFilterValues,
  RecordGroupRow,
  RecordGroupView,
  TextProperty,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { enVocabularyLabels } from '@tc96/primitives/lib/vocabulary'
import { useState } from 'react'
import { ptBRPropertyLabels } from '../properties/properties-labels.ts'
import type { RecordGroupControls } from './record-group-controls.ts'
import {
  fieldsSchema,
  fieldsValue,
  listSchema,
  listValue,
  metricsSchema,
  metricsValue,
} from './record-group-schema-ui.ts'

interface ComposedRecordGroupProps extends RecordGroupControls {
  onAction?: () => void
}

const typeFilter = [
  {
    allLabel: 'All types',
    id: 'type',
    label: enVocabularyLabels.property.type,
    options: [
      { label: 'Request', value: 'request' },
      { label: 'Contract', value: 'contract' },
    ],
  },
]

const sortOptions = [
  { label: 'Label', value: 'label' },
  { label: 'Recently changed', value: 'recent' },
]

export function ComposedRecordGroup({
  actions,
  actionsAlign,
  collapsible,
  count,
  defaultOpen,
  empty,
  error,
  filter,
  footer,
  leading,
  loading,
  onAction,
  title,
  variant,
  viewAll,
}: Readonly<ComposedRecordGroupProps>) {
  const icon = (Icon: typeof UserIcon) =>
    leading ? <Icon aria-hidden /> : undefined
  const [filterValues, setFilterValues] = useState<RecordGroupFilterValues>({})
  const [sortValue, setSortValue] = useState('label')

  return (
    <RecordGroup
      actionsAlign={actionsAlign}
      add={actions ? { label: 'Add property', onClick: onAction } : undefined}
      collapsible={collapsible}
      count={count ? 4 : undefined}
      defaultOpen={defaultOpen}
      empty={empty}
      emptyLabel="No properties yet"
      error={error ? 'The details could not be loaded.' : undefined}
      filter={
        filter
          ? {
              clearLabel: enVocabularyLabels.viewSettings.clearFilters,
              filterLabel: 'Filters',
              filters: typeFilter,
              filterValues,
              label: 'Filter',
              onFilterValuesChange: setFilterValues,
              onSortChange: setSortValue,
              sortLabel: 'Sort',
              sortOptions,
              sortValue,
            }
          : undefined
      }
      footer={
        footer ? <Button variant="ghost">View history</Button> : undefined
      }
      key={`${defaultOpen}-${empty}`}
      loading={loading}
      loadingLabel="Loading the details"
      title={title}
      variant={variant}
      viewAll={
        viewAll ? { label: 'View all', onClick: () => onAction?.() } : undefined
      }
    >
      {empty ? null : (
        <>
          <RecordGroupRow label="Type" leading={icon(ShapesIcon)}>
            <TextProperty
              value="Document request"
              variant="plain"
              labels={ptBRPropertyLabels.text}
            />
          </RecordGroupRow>
          <RecordGroupRow label="Owner" leading={icon(UserIcon)}>
            <TextProperty
              value="Mariana Souza"
              variant="plain"
              labels={ptBRPropertyLabels.text}
            />
          </RecordGroupRow>
          <RecordGroupRow label="Reference" leading={icon(HashIcon)}>
            <TextProperty
              value="REQ-1042"
              variant="plain"
              labels={ptBRPropertyLabels.text}
            />
          </RecordGroupRow>
          <RecordGroupRow label="Due" leading={icon(CalendarDotsIcon)}>
            <DateProperty
              readOnly
              value="2026-10-21"
              variant="plain"
              labels={ptBRPropertyLabels.date}
            />
          </RecordGroupRow>
        </>
      )}
    </RecordGroup>
  )
}

export const recordGroupStates = ['ready', 'loading', 'empty', 'error'] as const

export type RecordGroupState = (typeof recordGroupStates)[number]

export interface RecordGroupStateArgs {
  state: RecordGroupState
}

const stateProps = (state: RecordGroupState) => ({
  error: state === 'error' ? 'The group could not be loaded.' : undefined,
  loading: state === 'loading',
})

export function FieldsLayout({ state }: Readonly<RecordGroupStateArgs>) {
  const [value, setValue] = useState(fieldsValue)
  const [filterValues, setFilterValues] = useState<RecordGroupFilterValues>({})
  const [sortValue, setSortValue] = useState('label')

  return (
    <RecordGroupView
      {...stateProps(state)}
      displayLabels={ptBRPropertyLabels}
      filterValues={filterValues}
      onFilterValuesChange={setFilterValues}
      onSortChange={setSortValue}
      onValueChange={setValue}
      schema={fieldsSchema}
      sortValue={sortValue}
      value={state === 'empty' ? {} : value}
    />
  )
}

export interface ListLayoutArgs extends RecordGroupStateArgs {
  itemActions?: boolean
  onItemAction?: (itemId: string, actionId: string) => void
}

export function ListLayout({
  itemActions = false,
  onItemAction,
  state,
}: Readonly<ListLayoutArgs>) {
  return (
    <RecordGroupView
      {...stateProps(state)}
      onAdd={() => undefined}
      onItemAction={
        itemActions ? (onItemAction ?? (() => undefined)) : undefined
      }
      onViewAll={() => undefined}
      schema={listSchema}
      value={state === 'empty' ? [] : listValue}
    />
  )
}

export function MetricsLayout({ state }: Readonly<RecordGroupStateArgs>) {
  return (
    <RecordGroupView
      {...stateProps(state)}
      schema={metricsSchema}
      value={state === 'empty' ? {} : metricsValue}
    />
  )
}

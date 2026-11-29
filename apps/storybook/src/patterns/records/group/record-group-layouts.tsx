import {
  CalendarDotsIcon,
  HashIcon,
  ShapesIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import { enVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import {
  DateProperty,
  RecordGroup,
  type RecordGroupFilterValues,
  RecordGroupRow,
  TextProperty,
} from '@tc96/ui/patterns'
import { useState } from 'react'
import { ptBRPropertyLabels } from '../../properties/properties-labels.ts'
import type { RecordGroupControls } from './record-group-controls.ts'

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
  chevron,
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
      chevron={chevron}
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

import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { DateProperty } from '@tc96/patterns/properties/display/date/date-property'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  dataPriorities,
  dataPriorityAppearance,
} from '../../shared/properties/data-priority'
import {
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import { TaskCandidates } from './tasks-3-candidates'
import { tasks3Definition } from './tasks-3-definition'
import type { Tasks3PartsOptions } from './types'

export const tasks3Parts = defineCollectionParts<
  typeof tasks3Definition,
  Tasks3PartsOptions
>(tasks3Definition, {
  cells: {
    task: ({ record }) => (
      <div className="grid min-w-0 gap-0.5">
        <span className="truncate font-medium leading-5">{record.title}</span>
        <span className="truncate text-muted-foreground text-xs">
          {record.project}
        </span>
      </div>
    ),
    priority: ({ labels, record }) =>
      record.priority ? (
        <DataSelect
          ariaLabel={labels.columns.priority}
          options={dataSelectOptions(
            dataPriorities,
            labels.options.priority,
            dataPriorityAppearance,
          )}
          value={record.priority}
          variant="plain"
        />
      ) : null,
    due: ({ labels, locale, record, texts, timeZone }) => (
      <DateProperty
        ariaLabel={labels.columns.due}
        className={record.overdue ? 'text-warning-foreground' : undefined}
        isOverdue={Boolean(record.overdue)}
        labels={{ fallback: texts.noDue }}
        locale={locale}
        timeZone={timeZone}
        value={record.dueOn}
        variant="plain"
      />
    ),
    estimate: ({ record, texts }) => (
      <span className={record.estimate ? undefined : 'text-muted-foreground'}>
        {record.estimate ?? texts.noEstimate}
      </span>
    ),
    candidates: ({ locale, record, report, texts }) => (
      <TaskCandidates
        locale={locale}
        record={record}
        report={report}
        texts={texts}
      />
    ),
  },
  icons: {
    due: propertyIcons.due,
    priority: propertyIcons.priority,
    project: propertyIcons.project,
  },
  options: {},
})

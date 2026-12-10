'use client'

import {
  DataTable,
  type DataTableProps,
} from '@tc96/ui/patterns/data-table/data-table'
import { useDataTable } from '@tc96/ui/patterns/data-table/use-data-table'
import {
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/ui/patterns/toolbar/components/collection-toolbar-heading'
import { useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import { createTableFormatter } from '../shared/table/format'
import { TableFrame } from '../shared/table/table-frame'
import { tableLoadState } from '../shared/table/table-load-state'
import { TableToolbar } from '../shared/table/table-toolbar'
import { createSupportRulesColumns } from './support-rules-columns'
import { resolveSupportRulesLabels } from './support-rules-labels'
import { SupportRulesSkeleton } from './support-rules-skeleton'
import { SupportRulesToolbar } from './support-rules-toolbar'
import type { SupportRule, SupportRulesProps } from './types'

type RowDragAnnouncements = NonNullable<
  DataTableProps<SupportRule>['rowDragAnnouncements']
>

/**
 * An ordered list of routing rules on the collection Data Table, a semantic
 * `<table>`: a drag handle, the position, the rule with its icon and
 * description, the scope property, the condition, the effect, the matches of
 * the period, an enabled switch and a row menu. The first rule that matches
 * wins, so the order is the data. Reach for it wherever a list is evaluated top
 * to bottom and people reorder it by hand.
 *
 * It is a section, not a page: it renders no `main` landmark. The block never
 * reorders `rules`: a drop or a keyboard move calls `onRuleMove` with the rule,
 * its position before and after, and the rule it landed on; the consumer moves
 * the rule and passes the new array.
 */
export function SupportRules({
  className,
  currency,
  error,
  labels: labelsProp,
  locale,
  onEnabledChange,
  onResetOrder,
  onRetry,
  onRowAction,
  onRuleMove,
  orderChanged = false,
  pending,
  rowActions,
  rules,
}: Readonly<SupportRulesProps>) {
  const labels = useMemo(
    () => resolveSupportRulesLabels(labelsProp),
    [labelsProp],
  )
  const formatter = useMemo(
    () => createTableFormatter({ currency, locale }),
    [currency, locale],
  )
  const handlersRef = useRef({ onEnabledChange, onRowAction })
  useLayoutEffect(() => {
    handlersRef.current = { onEnabledChange, onRowAction }
  })
  const handleRowAction = useCallback(
    (actionId: string, ruleId: string) =>
      handlersRef.current.onRowAction?.(actionId, ruleId),
    [],
  )
  const handleEnabledChange = useCallback(
    (ruleId: string, enabled: boolean) =>
      handlersRef.current.onEnabledChange?.(ruleId, enabled),
    [],
  )
  const hasRowMenu = Boolean(onRowAction)
  const hasEnabledChange = Boolean(onEnabledChange)

  const columns = useMemo(
    () =>
      createSupportRulesColumns({
        formatter,
        labels,
        onEnabledChange: hasEnabledChange ? handleEnabledChange : undefined,
        onRowAction: hasRowMenu ? handleRowAction : undefined,
        rowActions,
      }),
    [
      formatter,
      handleEnabledChange,
      handleRowAction,
      hasEnabledChange,
      hasRowMenu,
      labels,
      rowActions,
    ],
  )

  const { table } = useDataTable<SupportRule>({
    columns,
    data: rules,
    density: 'medium',
    enableSorting: false,
    getRowId: (rule) => rule.id,
  })

  const namesRef = useRef(new Map<string, string>())
  useLayoutEffect(() => {
    namesRef.current = new Map(rules.map((rule) => [rule.id, rule.name]))
  }, [rules])
  const announcements = useMemo<RowDragAnnouncements>(() => {
    const name = (id: string) => namesRef.current.get(id) ?? id
    return {
      end: ({ canceled, rowCount, rowId, toIndex }) =>
        canceled
          ? labels.dragCancel(name(rowId))
          : labels.dragDrop(name(rowId), toIndex + 1, rowCount),
      instructions: labels.dragInstructions,
      over: ({ overIndex, rowCount, rowId }) =>
        labels.dragOver(name(rowId), overIndex + 1, rowCount),
      start: ({ index, rowCount, rowId }) =>
        labels.dragStart(name(rowId), index + 1, rowCount),
    }
  }, [labels])

  const loadState = tableLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SupportRulesSkeleton label={labels.loading} />,
  })

  const active = rules.filter((rule) => rule.enabled).length
  const matches = rules.reduce((total, rule) => total + rule.matches, 0)

  return (
    <TableFrame
      className={className}
      data-block="support"
      title={labels.title}
      toolbar={
        loadState ? (
          <TableToolbar
            aria-label={labels.toolbar}
            left={
              <CollectionToolbarHeading>
                <CollectionToolbarTitle>{labels.title}</CollectionToolbarTitle>
              </CollectionToolbarHeading>
            }
          />
        ) : (
          <SupportRulesToolbar
            description={labels.summary(active, formatter.number(matches))}
            labels={labels}
            onResetOrder={onResetOrder}
            orderChanged={orderChanged}
          />
        )
      }
    >
      {loadState ?? (
        <DataTable
          aria-label={labels.title}
          emptyMessage={labels.empty}
          onRowMove={
            onRuleMove
              ? ({ fromIndex, overRowId, rowId, toIndex }) =>
                  onRuleMove({
                    fromIndex,
                    overRuleId: overRowId,
                    ruleId: rowId,
                    toIndex,
                  })
              : undefined
          }
          rowDragAnnouncements={announcements}
          table={table}
        />
      )}
    </TableFrame>
  )
}

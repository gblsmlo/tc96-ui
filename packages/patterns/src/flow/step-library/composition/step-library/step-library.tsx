'use client'

import { Empty, EmptyDescription } from '@tc96/primitives/empty'
import { RecordGroupHeader } from '@tc96/patterns/records/record-group/components/record-group-header'
import { RecordGroupFilter } from '@tc96/patterns/records/record-group/composition/record-group-filter/record-group-filter'
import type { RecordGroupFilterValues } from '@tc96/patterns/records/record-group/core'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { viewSettingsIcons } from '@tc96/primitives/lib/vocabulary'
import { cn } from '@tc96/utils'
import { type ReactElement, useId, useState } from 'react'
import { FlowStepLibrarySkeleton } from '../../components/step-library-skeleton'
import {
  defaultFlowStepLibraryLabels,
  type FlowStepLibraryLayout,
} from '../../core'
import {
  flowStepLibraryClassName,
  flowStepLibraryFooterClassName,
  flowStepLibraryGroupsClassName,
  flowStepLibraryHeaderClassName,
} from '../../lib/variants'
import type { FlowStepLibraryProps } from '../../types'
import { FlowStepLibraryGroup } from '../step-library-group/step-library-group'
import { usePatternTexts } from '../../../../locale/use-pattern-texts'

const { grid: GridIcon, list: ListIcon } = viewSettingsIcons

/** Panel of draggable pieces, one per step type, grouped by label, shown as a grid or a list, with a filter by group in the header and a footer slot for the last run. */
export function FlowStepLibrary({
  children,
  className,
  collapsed = false,
  disabled = false,
  groups,
  icons,
  labels,
  layout: layoutProp,
  loading = false,
  onAdd,
  onLayoutChange,
}: Readonly<FlowStepLibraryProps>): ReactElement {
  const texts = usePatternTexts('flowStepLibrary', defaultFlowStepLibraryLabels)
  const text = { ...texts, ...labels }
  const titleId = useId()
  const [ownLayout, setOwnLayout] = useState<FlowStepLibraryLayout>('grid')
  const layout = layoutProp ?? ownLayout
  const [filterValues, setFilterValues] = useState<RecordGroupFilterValues>({})
  const chosen = filterValues.group ?? []
  const visible =
    collapsed || chosen.length === 0
      ? groups
      : groups.filter((group) => chosen.includes(group.label))

  const changeLayout = (next: FlowStepLibraryLayout) => {
    setOwnLayout(next)
    onLayoutChange?.(next)
  }

  return (
    <section
      aria-busy={loading || undefined}
      aria-labelledby={titleId}
      className={cn(flowStepLibraryClassName, className)}
      data-collapsed={collapsed || undefined}
      data-slot="flow-step-library"
    >
      <div className={flowStepLibraryHeaderClassName}>
        {collapsed ? (
          <h2 className="sr-only" id={titleId}>
            {text.title}
          </h2>
        ) : (
          <RecordGroupHeader
            actions={
              loading || groups.length === 0 ? null : (
                <>
                  <ToggleGroup
                    aria-label={text.layout}
                    onValueChange={([next]) => {
                      if (next === 'grid' || next === 'list') changeLayout(next)
                    }}
                    size="sm"
                    value={[layout]}
                  >
                    <ToggleGroupItem aria-label={text.layoutGrid} value="grid">
                      <GridIcon aria-hidden="true" />
                    </ToggleGroupItem>
                    <ToggleGroupItem aria-label={text.layoutList} value="list">
                      <ListIcon aria-hidden="true" />
                    </ToggleGroupItem>
                  </ToggleGroup>
                  {groups.length > 1 ? (
                    <RecordGroupFilter
                      clearLabel={text.filterClear}
                      filters={[
                        {
                          allLabel: text.filterAll,
                          id: 'group',
                          label: text.filterGroup,
                          options: groups.map(({ label }) => ({
                            label,
                            value: label,
                          })),
                        },
                      ]}
                      filterValues={filterValues}
                      label={text.filter}
                      onFilterValuesChange={setFilterValues}
                    />
                  ) : null}
                </>
              )
            }
            actionsAlign="between"
            collapsible={false}
            count={
              loading
                ? undefined
                : visible.reduce((sum, group) => sum + group.types.length, 0)
            }
            title={text.title}
            titleId={titleId}
            variant="plain"
          />
        )}
      </div>
      <ScrollArea className="min-h-0 flex-1" scrollFade>
        {loading ? (
          <FlowStepLibrarySkeleton layout={collapsed ? 'collapsed' : layout} />
        ) : visible.length ? (
          <div
            className={flowStepLibraryGroupsClassName}
            data-slot="flow-step-library-groups"
          >
            {visible.map((group) => (
              <FlowStepLibraryGroup
                collapsed={collapsed}
                disabled={disabled}
                group={group}
                icons={icons}
                key={group.label}
                layout={layout}
                onAdd={onAdd}
              />
            ))}
          </div>
        ) : (
          <Empty className="py-8">
            <EmptyDescription>{text.empty}</EmptyDescription>
          </Empty>
        )}
      </ScrollArea>
      {children ? (
        <div
          className={flowStepLibraryFooterClassName}
          data-slot="flow-step-library-footer"
        >
          {children}
        </div>
      ) : null}
    </section>
  )
}

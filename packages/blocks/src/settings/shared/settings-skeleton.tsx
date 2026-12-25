import { Card } from '@tc96/primitives/card'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'

type RowStart = 'avatar' | 'icon' | 'none'
type RowEnd = 'button' | 'menu' | 'none' | 'select' | 'switch'

const placeholderIds = (prefix: string, length: number) =>
  Array.from({ length }, (_, index) => `${prefix}-${index}`)

const titleWidths = ['w-40', 'w-32', 'w-48', 'w-36', 'w-44']
const descriptionWidths = ['w-64', 'w-56', 'w-72', 'w-60', 'w-52']

/** Props of `SettingsSkeleton`. */
export interface SettingsSkeletonProps {
  /** The placeholder shapes of the block. */
  children: ReactNode
  /** Merged into the root element's classes. */
  className?: string
  /** Accessible name of the loading `output`. */
  label: string
}

/**
 * Loading `output` that wraps the skeleton of a settings block and names it
 * for assistive technology.
 */
export function SettingsSkeleton({
  children,
  className,
  label,
}: Readonly<SettingsSkeletonProps>) {
  return (
    <output
      aria-busy="true"
      aria-label={label}
      className={cn('flex flex-col divide-y', className)}
      data-slot="settings-skeleton"
    >
      {children}
    </output>
  )
}

/** Props of `SettingsSectionSkeleton`. */
export interface SettingsSectionSkeletonProps {
  /** Draws a placeholder for the section header button. */
  action?: boolean
  /** The placeholder rows inside the section card. */
  children: ReactNode
  /** Draws a placeholder line for the section description. */
  description?: boolean
}

/**
 * Placeholder of a settings section: a header with bars for the title and
 * description, and a card that holds the placeholder rows.
 */
export function SettingsSectionSkeleton({
  action = false,
  children,
  description = false,
}: Readonly<SettingsSectionSkeletonProps>) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-end justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <Skeleton className="h-5 w-32" />
          {description ? <Skeleton className="h-4 w-72 max-w-full" /> : null}
        </div>
        {action ? <Skeleton className="h-8 w-24 shrink-0" /> : null}
      </div>
      <Card>
        <div className="flex flex-col divide-y px-6 py-3">{children}</div>
      </Card>
    </div>
  )
}

function RowEndSkeleton({ end }: Readonly<{ end: RowEnd }>) {
  if (end === 'switch')
    return <Skeleton className="h-5 w-9 shrink-0 rounded-full" />
  if (end === 'select') return <Skeleton className="h-8 w-36 shrink-0" />
  if (end === 'button') return <Skeleton className="h-8 w-24 shrink-0" />
  if (end === 'menu') return <Skeleton className="size-8 shrink-0" />
  return null
}

/** Props of `SettingsRowsSkeleton`. */
export interface SettingsRowsSkeletonProps {
  /** How many placeholder rows to draw. */
  count: number
  /** Draws a second bar under the title of each row. Defaults to `true`. */
  description?: boolean
  /** The control placeholder at the end of each row. Defaults to `none`. */
  end?: RowEnd
  /** The avatar or icon placeholder at the start of each row. Defaults to `none`. */
  start?: RowStart
}

/** Placeholder rows shared by the settings skeletons. */
export function SettingsRowsSkeleton({
  count,
  description = true,
  end = 'none',
  start = 'none',
}: Readonly<SettingsRowsSkeletonProps>) {
  return placeholderIds('row', count).map((id, index) => (
    <div className="flex items-center gap-3 py-3" key={id}>
      {start === 'avatar' ? (
        <Skeleton className="size-10 shrink-0 rounded-full" />
      ) : null}
      {start === 'icon' ? <Skeleton className="size-4 shrink-0" /> : null}
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <Skeleton className={cn('h-4 max-w-full', titleWidths[index % 5])} />
        {description ? (
          <Skeleton
            className={cn('h-3.5 max-w-full', descriptionWidths[index % 5])}
          />
        ) : null}
      </div>
      <RowEndSkeleton end={end} />
    </div>
  ))
}

/** Props of `SettingsCollapsedSkeleton`. */
export interface SettingsCollapsedSkeletonProps {
  /** The placeholder rows under the group header. */
  children: ReactNode
}

/** Placeholder of a collapsed settings group: a header bar and its rows. */
export function SettingsCollapsedSkeleton({
  children,
}: Readonly<SettingsCollapsedSkeletonProps>) {
  return (
    <div className="my-1 flex flex-col first:mt-4 last:mb-4">
      <Skeleton className="h-10 w-full rounded-lg" />
      <div className="flex flex-col">{children}</div>
    </div>
  )
}

/** Props of `SettingsTableSkeleton`. */
export interface SettingsTableSkeletonProps {
  /** How many columns each placeholder row has. */
  columns: number
  /** How many body rows to draw; a header row is added. */
  rows: number
}

/** Placeholder of a table: a header row and body rows of equal columns. */
export function SettingsTableSkeleton({
  columns,
  rows,
}: Readonly<SettingsTableSkeletonProps>) {
  return (
    <div className="flex flex-col divide-y py-2">
      {placeholderIds('row', rows + 1).map((rowId, row) => (
        <div
          className="grid gap-4 py-3"
          key={rowId}
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {placeholderIds('cell', columns).map((cellId) => (
            <Skeleton
              className={row === 0 ? 'h-3.5 w-16' : 'h-4 w-full'}
              key={cellId}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

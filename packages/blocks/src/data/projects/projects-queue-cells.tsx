'use client'

import { CheckCircleIcon, CircleIcon, FolderIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { Input } from '@tc96/primitives/input'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import type {
  CollectionCell,
  CollectionSlotProps,
} from '@tc96/patterns/collection/parts'
import { TextProperty } from '@tc96/patterns/properties/display/text/text-property'
import { Tabs, TabsList, TabsTab } from '@tc96/primitives/tabs'
import { cn } from '@tc96/utils'
import { dataPriorityAppearance } from '../shared/properties/data-priority'
import {
  DataOwner,
  DataSelect,
  dataSelectOptions,
} from '../shared/properties/data-properties'
import {
  projectsPriorities,
  projectsQueueStatuses,
  projectsQueueViews,
} from './options'
import type { projectsQueueDefinition } from './projects-queue-definition'
import type { ProjectsQueuePartsOptions } from './types'

type ProjectsQueueCell = CollectionCell<
  typeof projectsQueueDefinition,
  ProjectsQueuePartsOptions
>

type ProjectsQueueSlotProps = CollectionSlotProps<
  typeof projectsQueueDefinition,
  ProjectsQueuePartsOptions
>

/** Renders the title of a queue task after its done mark; a done task is struck through. */
export const ProjectsQueueTaskCell: ProjectsQueueCell = ({ record }) => {
  const done = record.status === 'done'
  const Icon = done ? CheckCircleIcon : CircleIcon
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Icon
        aria-hidden="true"
        className={cn(
          'size-4 shrink-0',
          done ? 'text-foreground' : 'text-muted-foreground',
        )}
        data-done={done ? 'true' : undefined}
        weight={done ? 'fill' : 'regular'}
      />
      <span
        className={cn('truncate', done && 'text-muted-foreground line-through')}
        data-slot="projects-queue-title"
      >
        {record.title}
      </span>
    </span>
  )
}

/** Renders the status of a queue task. */
export const ProjectsQueueStatusCell: ProjectsQueueCell = ({
  labels,
  record,
  texts,
}) => (
  <DataSelect
    ariaLabel={labels.columns.status}
    options={dataSelectOptions(
      projectsQueueStatuses,
      texts.statuses,
      statusAppearance,
    )}
    value={record.status}
  />
)

/** Renders the assignee of a queue task. */
export const ProjectsQueueAssigneeCell: ProjectsQueueCell = ({
  labels,
  record,
}) => (
  <DataOwner
    ariaLabel={labels.columns.assignee}
    owners={[record.assignee]}
    placeholder={labels.columns.assignee}
    value={record.assignee.id}
  />
)

/** Renders the priority of a queue task. */
export const ProjectsQueuePriorityCell: ProjectsQueueCell = ({
  labels,
  record,
}) => (
  <DataSelect
    ariaLabel={labels.columns.priority}
    options={dataSelectOptions(
      projectsPriorities,
      labels.options.priority,
      dataPriorityAppearance,
    )}
    value={record.priority}
  />
)

/** Renders the project of a queue task. */
export const ProjectsQueueProjectCell: ProjectsQueueCell = ({
  labels,
  record,
}) => (
  <TextProperty
    ariaLabel={labels.columns.project}
    icon={FolderIcon}
    value={record.project}
  />
)

/** The search field of the toolbar, drawn only when `options.search` is set: it shows that text and reports the `search` event on every keystroke. */
export function ProjectsQueueSearch({
  options,
  report,
  texts,
}: ProjectsQueueSlotProps) {
  if (options.search === undefined) return null
  return (
    <Input
      aria-label={texts.search}
      className="w-40 max-w-64 sm:w-64"
      data-slot="projects-queue-search"
      onChange={(event) =>
        report({ event: 'search', payload: event.target.value, type: 'event' })
      }
      placeholder={texts.search}
      type="search"
      value={options.search}
    />
  )
}

const pickView = (value: unknown) =>
  projectsQueueViews.find((view) => view === value)

/** The Todas, Ativas and Backlog tabs under the toolbar, drawn only when `options.view` is set: a tab reports the `view` event and the consumer passes the tasks of that view. */
export function ProjectsQueueTabs({
  options,
  report,
  texts,
}: ProjectsQueueSlotProps) {
  const { view, viewCounts } = options
  if (view === undefined) return null
  return (
    <Tabs
      onValueChange={(next) => {
        const picked = pickView(next)
        if (picked && picked !== view)
          report({ event: 'view', payload: picked, type: 'event' })
      }}
      value={view}
    >
      <TabsList aria-label={texts.viewsLabel} variant="underline">
        {projectsQueueViews.map((id) => (
          <TabsTab data-view={id} key={id} value={id}>
            {texts.views[id]}
            {viewCounts ? (
              <Badge className="tabular-nums" variant="secondary">
                {viewCounts[id]}
              </Badge>
            ) : null}
          </TabsTab>
        ))}
      </TabsList>
    </Tabs>
  )
}

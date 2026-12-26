import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'
import type { WidgetPerson } from '../../shared/types'

/** Where a milestone stands. */
export type MilestoneState = 'at-risk' | 'blocked' | 'done' | 'on-track'

/** What holds a milestone. */
export interface MilestoneBlocker {
  /** Days since it was blocked. */
  days: number
  /** Who can clear it. */
  owner: WidgetPerson
  /** What is missing. */
  reason: string
}

/** One date the project has to meet. */
export interface ProjectMilestone {
  /** What holds it, when it is blocked. */
  blocker?: MilestoneBlocker
  /** Date, already written for the reader. */
  date: string
  /** What is left for it, such as `2 of 6 conditions met`. */
  detail?: string
  /** Stable key of the milestone. */
  id: string
  /** Name of the milestone. */
  label: string
  /** State of the milestone. */
  state: MilestoneState
}

/** Texts of `ProjectWidget2`; every key has an English default. */
export interface ProjectWidget2Labels extends WidgetLoadLabels {
  /** Age of a blocker, by plural form; `{count}` is the number of days. */
  days: Readonly<{ one: string; other: string }>
  /** Text shown when the project has no milestones. */
  empty: string
  /** Name of each state. */
  state: Readonly<Record<MilestoneState, string>>
  /** Line of the blocker; `{owner}` is who can clear it. */
  waiting: string
}

/** Props of `ProjectWidget2`. */
export interface ProjectWidget2Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link to the plan. */
  action?: ReactNode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<ProjectWidget2Labels>
  /** Locale that picks the plural form. Defaults to `en-US`. */
  locale?: string
  /** Milestones in date order. */
  milestones: readonly ProjectMilestone[]
  /** Called with the id of a milestone; without it the names are plain text. */
  onMilestoneOpen?: (id: string) => void
  /** Card heading; also names the card region. */
  title: ReactNode
}

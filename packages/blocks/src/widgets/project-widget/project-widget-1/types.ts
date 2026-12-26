import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'
import type { WidgetPerson } from '../../shared/types'

/** How a project stands against its plan. */
export type ProjectHealth = 'at-risk' | 'off-track' | 'on-track'

/** The last written update of a project. */
export interface ProjectUpdate {
  /** Who wrote it. */
  author: WidgetPerson
  /** The decision or help the author asks for. */
  decision?: string
  /** Health the author chose. */
  health: ProjectHealth
  /** When it was posted, already written for the reader. */
  posted: string
  /** Set when it is older than the team accepts. */
  stale?: boolean
  /** The text of the update. */
  text: string
}

/** What the tasks say about the health, computed by the product. */
export interface ProjectHealthSignal {
  /** Health the tasks point to. */
  health: ProjectHealth
  /** Why, such as `3 blocked tasks and 4 days behind`. */
  reason: string
}

/** Texts of `ProjectWidget1`; every key has an English default. */
export interface ProjectWidget1Labels extends WidgetLoadLabels {
  /** Heading of the decision asked for. */
  decision: string
  /** Text shown when the project has no update. */
  empty: string
  /** Name of each health. */
  health: Readonly<Record<ProjectHealth, string>>
  /** Notice when the tasks do not agree with the author; `{health}` is what they point to and `{reason}` why. */
  signal: string
  /** Badge of an old update. */
  stale: string
}

/** Props of `ProjectWidget1`. */
export interface ProjectWidget1Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as the button that writes an update. */
  action?: ReactNode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<ProjectWidget1Labels>
  /** What the tasks say; shown only when it differs from the author. */
  signal?: ProjectHealthSignal
  /** Card heading; also names the card region. */
  title: ReactNode
  /** The last update, or `null` before the first one. */
  update: ProjectUpdate | null
}

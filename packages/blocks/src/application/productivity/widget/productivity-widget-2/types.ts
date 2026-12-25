import type { ComponentProps, ReactNode } from 'react'
import type { AvatarStackPerson } from '@tc96/patterns/widgets/shared/avatar-stack'
import type { WidgetExpandProps } from '@tc96/patterns/widgets/shared/expandable-list'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** A subtask listed in `ProductivityWidget2`. */
export interface ProjectSubtask {
  /** Whether the subtask is checked. */
  done: boolean
  /** Stable key of the subtask. */
  id: string
  /** Subtask name. */
  label: string
}

/** A tag shown on a project card. */
export interface ProjectTag {
  /** Stable key of the tag. */
  id: string
  /** Tag text. */
  label: ReactNode
}

/** Texts of `ProductivityWidget2`; every key has an English default. */
export interface ProductivityWidget2Labels extends WidgetLoadLabels {
  /** Accessible name of the people list. */
  people?: string
  /** Caption of the progress meter. */
  progress: ReactNode
  /** Accessible name of the subtask list. */
  subtasks: string
}

/** Props of `ProductivityWidget2`. */
export interface ProductivityWidget2Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /** Text under the title. */
  description?: ReactNode
  /** Caption under the end of the progress meter, such as the due date. */
  endLabel?: ReactNode
  /** Collapse settings of the subtask list. */
  expand?: WidgetExpandProps
  /** Content at the bottom of the card. */
  footer?: ReactNode
  /** Locale used for the progress percentage. */
  locale?: string
  /** Information shown beside the people, such as a comment count. */
  meta?: ReactNode
  /**
   * Called with the subtask id and its new state when the user toggles it; the
   * subtasks are read-only when omitted.
   */
  onSubtaskToggle?: (id: string, done: boolean) => void
  /** People working on the project. */
  people?: readonly AvatarStackPerson[]
  /**
   * Progress as a ratio from 0 to 1. Defaults to the share of done subtasks.
   */
  progress?: number
  /** Caption under the start of the progress meter, such as the start date. */
  startLabel?: ReactNode
  /** Subtasks in display order. */
  subtasks?: readonly ProjectSubtask[]
  /** Tags shown on the card. */
  tags?: readonly ProjectTag[]
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<ProductivityWidget2Labels>
}

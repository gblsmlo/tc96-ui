import type {
  GridFormatProps,
  GridLoadLabels,
  GridLoadProps,
} from '../../shared/grid/types'
import type { DataOptionAppearance } from '../../shared/properties/types'

export type Support3RuleIcon = 'alert' | 'clock' | 'people' | 'sliders' | 'tag'

export interface Support3Scope {
  label: string
  tone?: DataOptionAppearance['tone']
}

export type Support3ColumnId =
  | 'actions'
  | 'condition'
  | 'drag'
  | 'effect'
  | 'enabled'
  | 'matches'
  | 'rank'
  | 'rule'
  | 'scope'

export interface Support3Rule {
  condition: string
  description: string
  effect: string
  enabled: boolean
  icon: Support3RuleIcon
  id: string
  matches: number
  name: string
  scope: Support3Scope
}

export interface Support3RuleMove {
  fromIndex: number
  overRuleId: string
  ruleId: string
  toIndex: number
}

export interface Support3RowAction {
  destructive?: boolean
  id: string
  label: string
}

export interface Support3Labels extends GridLoadLabels {
  columns: Record<Support3ColumnId, string>
  dragCancel: (rule: string) => string
  dragDrop: (rule: string, position: number, total: number) => string
  dragHandle: (rule: string) => string
  dragInstructions: string
  dragOver: (rule: string, position: number, total: number) => string
  dragStart: (rule: string, position: number, total: number) => string
  empty: string
  enabledFor: (rule: string) => string
  matchesIn: (matches: string) => string
  period: string
  resetOrder: string
  rowActionsFor: (rule: string) => string
  summary: (active: number, matches: string) => string
  title: string
  toolbar: string
}

export type Support3LabelsOverride = Partial<
  Omit<Support3Labels, 'columns'>
> & {
  columns?: Partial<Support3Labels['columns']>
}

export interface Support3Props extends GridFormatProps, GridLoadProps {
  /** Merged into the root classes. */
  className?: string
  /** Overrides the texts of the block; `columns` merges key by key. */
  labels?: Support3LabelsOverride
  /** Called by the switch; without it the switch is disabled. */
  onEnabledChange?: (ruleId: string, enabled: boolean) => void
  /**
   * Restaurar ordem renders in the toolbar only with it, and not while
   * `pending` or `error`.
   */
  onResetOrder?: () => void
  /** Called when `rowActions` changes. */
  onRowAction?: (actionId: string, ruleId: string) => void
  /**
   * Called once per drop with `{ ruleId, fromIndex, toIndex, overRuleId }`; a
   * cancelled drag reports nothing. Without it the handles render disabled.
   */
  onRuleMove?: (move: Support3RuleMove) => void
  /** Enables Restaurar ordem. */
  orderChanged?: boolean
  /** The row menu renders only with both. */
  rowActions?: Support3RowAction[]
  /**
   * The rules in evaluation order. The position column is the index plus one.
   */
  rules: Support3Rule[]
}

import type { DataOptionAppearance } from '../../shared/properties/types'
import type {
  TableFormatProps,
  TableLoadLabels,
  TableLoadProps,
} from '../../shared/table/types'

export type Support4RuleIcon = 'alert' | 'clock' | 'people' | 'sliders' | 'tag'

export interface Support4Scope {
  label: string
  tone?: DataOptionAppearance['tone']
}

export type Support4ColumnId =
  | 'actions'
  | 'condition'
  | 'drag'
  | 'effect'
  | 'enabled'
  | 'matches'
  | 'rank'
  | 'rule'
  | 'scope'

export interface Support4Rule {
  condition: string
  description: string
  effect: string
  enabled: boolean
  icon: Support4RuleIcon
  id: string
  matches: number
  name: string
  scope: Support4Scope
}

export interface Support4RuleMove {
  fromIndex: number
  overRuleId: string
  ruleId: string
  toIndex: number
}

export interface Support4RowAction {
  destructive?: boolean
  id: string
  label: string
}

export interface Support4Labels extends TableLoadLabels {
  columns: Record<Support4ColumnId, string>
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

export type Support4LabelsOverride = Partial<
  Omit<Support4Labels, 'columns'>
> & {
  columns?: Partial<Support4Labels['columns']>
}

export interface Support4Props extends TableFormatProps, TableLoadProps {
  /** Merged into the root classes. */
  className?: string
  /** Overrides the texts of the block; `columns` merges key by key. */
  labels?: Support4LabelsOverride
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
  onRuleMove?: (move: Support4RuleMove) => void
  /** Enables Restaurar ordem. */
  orderChanged?: boolean
  /** The row menu renders only with both. */
  rowActions?: Support4RowAction[]
  /**
   * The rules in evaluation order. The position column is the index plus one.
   */
  rules: Support4Rule[]
}

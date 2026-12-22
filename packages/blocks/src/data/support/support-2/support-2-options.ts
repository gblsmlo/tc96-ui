import type { SupportRule, SupportRuleRow } from './types'

/** The rows `support2Definition` lists: each rule with its place in the evaluation order. */
export function supportRuleRowsOf(
  rules: readonly SupportRule[],
): SupportRuleRow[] {
  return rules.map((rule, index) => ({ ...rule, position: index + 1 }))
}

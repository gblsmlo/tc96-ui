import type { SupportRule, SupportRuleRow } from './types'

/** The rows `support2Definition` lists: each rule with its place in the evaluation order, counted after the `offset` rules of the earlier pages. */
export function supportRuleRowsOf(
  rules: readonly SupportRule[],
  offset = 0,
): SupportRuleRow[] {
  return rules.map((rule, index) => ({ ...rule, position: offset + index + 1 }))
}

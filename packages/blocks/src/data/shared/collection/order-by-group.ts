/** Orders rows by the option order of a grouping, because the table groups only consecutive rows. A group outside the options comes after them, a row without a group last, and the order inside a group stays. */
export function orderByGroup<TRow>(
  rows: readonly TRow[],
  optionIds: readonly string[],
  groupOf: (row: TRow) => string | null | undefined,
): TRow[] {
  const rank = new Map(optionIds.map((id, index) => [id, index]))
  const rankOf = (row: TRow) => {
    const group = groupOf(row)
    return group == null ? rank.size + 1 : (rank.get(group) ?? rank.size)
  }
  return [...rows].sort((a, b) => rankOf(a) - rankOf(b))
}

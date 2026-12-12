export function orderByGroup<TRecord extends object>(
  records: readonly TRecord[],
  field: string | undefined,
  optionIds: readonly string[] | undefined,
): TRecord[] {
  if (field === undefined || optionIds === undefined) return [...records]
  const rank = new Map(optionIds.map((id, index) => [id, index]))
  const rankOf = (record: TRecord) => {
    const value = (record as Readonly<Record<string, unknown>>)[field]
    return value == null
      ? rank.size + 1
      : (rank.get(String(value)) ?? rank.size)
  }
  return [...records].sort((a, b) => rankOf(a) - rankOf(b))
}

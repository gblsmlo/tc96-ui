export interface OptionLike {
  exclusive?: boolean
  label: string
  value: string
}

export type ResolvedOption<TOption extends OptionLike> =
  TOption | { label: TOption['value']; value: TOption['value'] }

export function resolveOption<TOption extends OptionLike>(
  options: readonly TOption[],
  value: TOption['value'],
): ResolvedOption<TOption> {
  return (
    options.find((option) => option.value === value) ?? {
      label: value,
      value,
    }
  )
}

export function resolveOptions<TOption extends OptionLike>(
  options: readonly TOption[],
  values: readonly TOption['value'][],
): ResolvedOption<TOption>[] {
  return values.map((value) => resolveOption(options, value))
}

/** The next choices once an `exclusive` option is involved: it stays alone, and leaves when another one is chosen. */
export function resolveExclusiveValues<TOption extends OptionLike>(
  options: readonly TOption[],
  previous: readonly TOption['value'][],
  next: readonly TOption['value'][],
): readonly TOption['value'][] {
  const { added } = diffValues(previous, next)
  if (added === null) return next

  const exclusive = new Set(
    options
      .filter((option) => option.exclusive)
      .map((option): TOption['value'] => option.value),
  )
  return exclusive.has(added)
    ? [added]
    : next.filter((value) => !exclusive.has(value))
}

export function diffValues<TValue>(
  previous: readonly TValue[],
  next: readonly TValue[],
): { added: TValue | null; removed: TValue | null } {
  const previousValues = new Set(previous)
  const nextValues = new Set(next)

  return {
    added: next.find((value) => !previousValues.has(value)) ?? null,
    removed: previous.find((value) => !nextValues.has(value)) ?? null,
  }
}

export function diffOptions<TOption extends OptionLike>(
  options: readonly TOption[],
  previous: readonly TOption['value'][],
  next: readonly TOption['value'][],
): {
  added: ResolvedOption<TOption> | null
  removed: ResolvedOption<TOption> | null
} {
  const { added, removed } = diffValues(previous, next)

  return {
    added: added === null ? null : resolveOption(options, added),
    removed: removed === null ? null : resolveOption(options, removed),
  }
}

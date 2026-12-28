import * as React from 'react'

/** The value of a prop pair such as `value` and `defaultValue`: the caller's when given, else its own state. */
export function useControlled<Value>(
  controlled: Value | undefined,
  initial: Value,
  onChange: ((value: Value) => void) | undefined,
) {
  const [own, setOwn] = React.useState(initial)
  const change = (value: Value) => {
    setOwn(value)
    onChange?.(value)
  }
  return [controlled === undefined ? own : controlled, change] as const
}

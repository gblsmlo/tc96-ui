import { useState } from 'react'

const sortedKeys = (_key: string, value: unknown) =>
  value && typeof value === 'object' && !Array.isArray(value)
    ? Object.fromEntries(
        Object.entries(value).sort(([a], [b]) => a.localeCompare(b)),
      )
    : value

export const financeRecordValuesKey = (values: unknown) =>
  values === undefined ? '' : JSON.stringify(values, sortedKeys)

export function useGeneration(open: boolean, values: unknown) {
  const key = financeRecordValuesKey(values)
  const [state, setState] = useState({ generation: 0, key, open })
  if (key !== state.key || (open && !state.open)) {
    setState({ generation: state.generation + 1, key, open })
  } else if (open !== state.open) {
    setState({ ...state, open })
  }
  return state.generation
}

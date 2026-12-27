import * as React from 'react'

export type FieldText = 'description' | 'error' | 'label'

interface FieldState {
  /** What pressing the label does: the control inside the field sets it. */
  activate: React.RefObject<(() => void) | undefined>
  disabled: boolean
  invalid: boolean
  setText: (part: FieldText, text: string | undefined) => void
  texts: Partial<Record<FieldText, string>>
}

export const FieldContext = React.createContext<FieldState | undefined>(
  undefined,
)

/**
 * What the `Field` around a control gives it. The label and the messages go to the control as text,
 * since React Native links a label to a control by id only on Android.
 */
export function useFieldControl(activate: () => void, ownDisabled?: boolean) {
  const field = React.useContext(FieldContext)
  const target = field?.activate
  const disabled = ownDisabled ?? field?.disabled ?? false

  React.useEffect(() => {
    if (!target || disabled) return
    target.current = activate
    return () => {
      target.current = undefined
    }
  })

  return {
    disabled,
    hint: field?.texts.error ?? field?.texts.description,
    invalid: field?.invalid ?? false,
    label: field?.texts.label,
  }
}

/** Gives the text of a part to the control of the field. */
export function useFieldText(part: FieldText, children: React.ReactNode) {
  const setText = React.useContext(FieldContext)?.setText
  const text =
    React.Children.toArray(children)
      .filter((child) => typeof child === 'string' || typeof child === 'number')
      .join('')
      .trim() || undefined

  React.useEffect(() => {
    setText?.(part, text)
    return () => setText?.(part, undefined)
  }, [part, setText, text])
}

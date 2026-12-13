import type { CheckboxPrimitive } from '@tc96/primitives/checkbox'
import type { ReactNode } from 'react'

/**
 * Props of `CheckboxCard`. Everything the COSS `Checkbox` takes, such as
 * `checked`, `defaultChecked`, `onCheckedChange`, `disabled`, `required`,
 * `name`, `value` and `aria-invalid`, goes to the checkbox.
 */
export interface CheckboxCardProps
  extends Omit<
    CheckboxPrimitive.Root.Props,
    'children' | 'className' | 'render' | 'title'
  > {
  /** Classes merged after the card classes. */
  className?: string
  /** Secondary text under the title; names the checkbox's description. */
  description?: ReactNode
  /** Primary text of the card; names the checkbox. */
  title: ReactNode
}

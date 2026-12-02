'use client'

import { EyeIcon, EyeSlashIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import { Field, FieldError, FieldLabel } from '@tc96/ui/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@tc96/ui/input-group'
import { type ReactElement, useState } from 'react'

export interface Signup3PasswordFieldProps {
  /** Accessible label of the button that hides the password. */
  /** Accessible label of the button that hides the password. */
  hideLabel: string
  /** Label of the field. */
  /** Visible label. */
  label: string
  /** Minimum length the browser enforces. */
  /** Minimum length the browser enforces. */
  minLength?: number
  /**
   * Name of the form field, which is also the key of its value and of its
   * `fieldErrors` entry.
   */
  /**
   * Name of the form field, which is also the key of its value and of its
   * `fieldErrors` entry.
   */
  name: string
  /** Placeholder text of the input. */
  /** Placeholder text of the input. */
  placeholder?: string
  /** Accessible label of the button that reveals the password. */
  /** Accessible label of the button that reveals the password. */
  showLabel: string
}

/**
 * Password Field of Signup3: a show and hide toggle and a placeholder, with no
 * confirmation. Composed of Field, InputGroup and Button.
 */
export function Signup3PasswordField({
  hideLabel,
  label,
  minLength,
  name,
  placeholder,
  showLabel,
}: Readonly<Signup3PasswordFieldProps>): ReactElement {
  const [visible, setVisible] = useState(false)
  const toggleLabel = visible ? hideLabel : showLabel
  return (
    <Field name={name}>
      <FieldLabel>{label}</FieldLabel>
      <InputGroup>
        <InputGroupInput
          autoComplete="new-password"
          minLength={minLength}
          placeholder={placeholder}
          required
          type={visible ? 'text' : 'password'}
        />
        <InputGroupAddon align="inline-end">
          <Button
            aria-label={toggleLabel}
            onClick={() => setVisible((current) => !current)}
            size="sm"
            title={toggleLabel}
            type="button"
            variant="ghost"
          >
            {visible ? <EyeSlashIcon aria-hidden /> : <EyeIcon aria-hidden />}
          </Button>
        </InputGroupAddon>
      </InputGroup>
      <FieldError />
    </Field>
  )
}

import { describe, expect, jest, test } from '@jest/globals'
import { fieldPartNames } from '@tc96/core/contracts/field'
import { fireEvent, render, screen } from '@testing-library/react-native'
import * as React from 'react'
import { TextInput } from 'react-native'
import { Checkbox } from '../checkbox'
import { Input } from '../input'
import { Select, SelectTrigger } from '../select'
import * as field from './field'

const { Field, FieldDescription, FieldError, FieldLabel } = field

const nameField = (props: field.FieldProps = {}) => (
  <Field {...props}>
    <FieldLabel>Name</FieldLabel>
    <Input testID="control" />
    <FieldDescription>Visible on your profile.</FieldDescription>
    <FieldError>Please enter your name.</FieldError>
  </Field>
)

describe('Field', () => {
  test('exports every part of the contract', () => {
    for (const name of fieldPartNames)
      expect(field[name]).toBeInstanceOf(Function)
  })

  test('the label names the control and the description is its hint', async () => {
    await render(nameField())
    const { props } = screen.getByTestId('control')
    expect(props['aria-label'] ?? props.accessibilityLabel).toBe('Name')
    expect(props.accessibilityHint).toBe('Visible on your profile.')
    expect(screen.queryByText('Please enter your name.')).toBeNull()
  })

  test('invalid shows the error and makes it the hint, until it is valid again', async () => {
    const { rerender } = await render(nameField({ invalid: true }))
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter your name.',
    )
    expect(screen.getByTestId('control').props.accessibilityHint).toBe(
      'Please enter your name.',
    )
    await rerender(nameField())
    expect(screen.queryByRole('alert')).toBeNull()
    expect(screen.getByTestId('control').props.accessibilityHint).toBe(
      'Visible on your profile.',
    )
  })

  test('disabled reaches the control', async () => {
    await render(nameField({ disabled: true }))
    expect(screen.getByTestId('control').props.editable).toBe(false)
  })

  test('the control keeps its own name and state over the field', async () => {
    await render(
      <Field disabled>
        <FieldLabel>Name</FieldLabel>
        <Input aria-label="Full name" disabled={false} testID="control" />
      </Field>,
    )
    expect(screen.getByLabelText('Full name')).toBe(
      screen.getByTestId('control'),
    )
    expect(screen.getByTestId('control').props.editable).toBe(true)
  })

  test('pressing the label focuses the input', async () => {
    const ref = React.createRef<React.ComponentRef<typeof TextInput>>()
    await render(
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input ref={ref} />
      </Field>,
    )
    if (!ref.current) throw new Error('The input gave no ref')
    const focus = jest.spyOn(ref.current, 'focus')
    await fireEvent.press(screen.getByText('Name'))
    expect(focus).toHaveBeenCalledTimes(1)
  })

  test('pressing the label toggles the checkbox it wraps, once', async () => {
    const onCheckedChange = jest.fn()
    await render(
      <Field>
        <FieldLabel>
          <Checkbox onCheckedChange={onCheckedChange} />
          Accept terms
        </FieldLabel>
      </Field>,
    )
    await fireEvent.press(screen.getByText('Accept terms'))
    expect(onCheckedChange.mock.calls).toEqual([[true]])
    await fireEvent.press(
      screen.getByRole('checkbox', { checked: true, name: 'Accept terms' }),
    )
    expect(onCheckedChange.mock.calls).toEqual([[true], [false]])
  })

  test('the label of a disabled field does nothing', async () => {
    const onCheckedChange = jest.fn()
    await render(
      <Field disabled>
        <FieldLabel>
          <Checkbox onCheckedChange={onCheckedChange} />
          Accept terms
        </FieldLabel>
      </Field>,
    )
    await fireEvent.press(screen.getByText('Accept terms'))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  test('the label of a control that is disabled on its own does nothing', async () => {
    const onCheckedChange = jest.fn()
    const onOpenChange = jest.fn()
    await render(
      <>
        <Field>
          <FieldLabel>Terms</FieldLabel>
          <Checkbox disabled onCheckedChange={onCheckedChange} />
        </Field>
        <Field>
          <FieldLabel>Status</FieldLabel>
          <Select disabled onOpenChange={onOpenChange}>
            <SelectTrigger />
          </Select>
        </Field>
      </>,
    )
    await fireEvent.press(screen.getByText('Terms'))
    await fireEvent.press(screen.getByText('Status'))
    expect(onCheckedChange).not.toHaveBeenCalled()
    expect(onOpenChange).not.toHaveBeenCalled()
  })
})

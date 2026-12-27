import { describe, expect, jest, test } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { Field, FieldLabel } from '../../components/field'
import { CheckboxCard } from './checkbox-card'
import { checkboxCardArgs } from './checkbox-card-fixtures'

describe('CheckboxCard', () => {
  test('is one checkbox, named by its texts, that a press toggles', async () => {
    const onCheckedChange = jest.fn()
    await render(
      <CheckboxCard {...checkboxCardArgs} onCheckedChange={onCheckedChange} />,
    )
    const card = screen.getByRole('checkbox', {
      checked: false,
      name: /Remind me to practice/,
    })
    await fireEvent.press(card)
    expect(onCheckedChange.mock.calls).toEqual([[true]])
    expect(screen.getByRole('checkbox', { checked: true })).toBeTruthy()
  })

  test('follows the caller when controlled', async () => {
    const onCheckedChange = jest.fn()
    await render(
      <CheckboxCard
        {...checkboxCardArgs}
        checked
        onCheckedChange={onCheckedChange}
      />,
    )
    await fireEvent.press(screen.getByRole('checkbox'))
    expect(onCheckedChange.mock.calls).toEqual([[false]])
    expect(screen.getByRole('checkbox', { checked: true })).toBeTruthy()
  })

  test('disabled ignores presses', async () => {
    const onCheckedChange = jest.fn()
    await render(
      <CheckboxCard
        {...checkboxCardArgs}
        disabled
        onCheckedChange={onCheckedChange}
      />,
    )
    await fireEvent.press(screen.getByRole('checkbox', { disabled: true }))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  test('the label of a field toggles it once', async () => {
    const onCheckedChange = jest.fn()
    await render(
      <Field>
        <FieldLabel>Reminders</FieldLabel>
        <CheckboxCard {...checkboxCardArgs} onCheckedChange={onCheckedChange} />
      </Field>,
    )
    await fireEvent.press(screen.getByText('Reminders'))
    expect(onCheckedChange.mock.calls).toEqual([[true]])
  })

  test('disabled ignores the label of its field too', async () => {
    const onCheckedChange = jest.fn()
    await render(
      <Field>
        <FieldLabel>Reminders</FieldLabel>
        <CheckboxCard
          {...checkboxCardArgs}
          disabled
          onCheckedChange={onCheckedChange}
        />
      </Field>,
    )
    await fireEvent.press(screen.getByText('Reminders'))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })
})

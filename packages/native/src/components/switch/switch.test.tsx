import { describe, expect, jest, test } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { Switch } from './switch'
import { ReminderField, switchArgs } from './switch-fixtures'

const control = () => screen.getByRole('switch', { name: 'Reminders' })

describe('Switch', () => {
  test('turns on and off when it keeps its own state', async () => {
    const onCheckedChange = jest.fn()
    await render(<Switch {...switchArgs} onCheckedChange={onCheckedChange} />)
    await fireEvent(control(), 'valueChange', true)
    expect(control().props.value).toBe(true)
    await fireEvent(control(), 'valueChange', false)
    expect(onCheckedChange.mock.calls).toEqual([[true], [false]])
    expect(control().props.value).toBe(false)
  })

  test('follows the caller when controlled', async () => {
    const onCheckedChange = jest.fn()
    await render(
      <Switch {...switchArgs} checked onCheckedChange={onCheckedChange} />,
    )
    await fireEvent(control(), 'valueChange', false)
    expect(onCheckedChange.mock.calls).toEqual([[false]])
    expect(control().props.value).toBe(true)
  })

  test('a field names it, and its label turns it once', async () => {
    const onCheckedChange = jest.fn()
    await render(<ReminderField onCheckedChange={onCheckedChange} />)
    await fireEvent.press(screen.getByText('Reminders'))
    expect(onCheckedChange.mock.calls).toEqual([[true]])
    expect(control().props.value).toBe(true)
  })

  test('disabled ignores presses, on its label too', async () => {
    const onCheckedChange = jest.fn()
    await render(<ReminderField disabled onCheckedChange={onCheckedChange} />)
    expect(control().props.disabled).toBe(true)
    await fireEvent.press(screen.getByText('Reminders'))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })
})

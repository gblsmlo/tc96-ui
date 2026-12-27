import { describe, expect, jest, test } from '@jest/globals'
import { alertDialogPartNames } from '@tc96/core/contracts/alert-dialog'
import { fireEvent, render, screen } from '@testing-library/react-native'
import * as alertDialog from './alert-dialog'
import { RemoveSongDialog } from './alert-dialog-fixtures'

const button = (name: string) => screen.getByRole('button', { name })

describe('AlertDialog', () => {
  test('exports every part of the contract', () => {
    for (const name of alertDialogPartNames)
      expect(alertDialog[name]).toBeInstanceOf(Function)
  })

  test('opens from the trigger and shows its title as a heading', async () => {
    const onOpenChange = jest.fn()
    await render(<RemoveSongDialog onOpenChange={onOpenChange} />)
    expect(screen.queryByRole('heading')).toBeNull()
    await fireEvent.press(button('Remove song'))
    expect(
      screen.getByRole('heading', { name: 'Remove this song?' }),
    ).toBeTruthy()
    expect(onOpenChange.mock.calls).toEqual([[true]])
  })

  test('the safe answer closes it without confirming', async () => {
    const onConfirm = jest.fn()
    await render(<RemoveSongDialog defaultOpen onConfirm={onConfirm} />)
    await fireEvent.press(button('Keep it'))
    expect(screen.queryByRole('heading')).toBeNull()
    expect(onConfirm).not.toHaveBeenCalled()
  })

  test('the other answer runs its action and closes it', async () => {
    const onConfirm = jest.fn()
    await render(<RemoveSongDialog defaultOpen onConfirm={onConfirm} />)
    await fireEvent.press(button('Remove'))
    expect(onConfirm).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('heading')).toBeNull()
  })

  test('stays open while the caller keeps it open', async () => {
    const onOpenChange = jest.fn()
    await render(<RemoveSongDialog onOpenChange={onOpenChange} open />)
    await fireEvent.press(button('Keep it'))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(screen.getByRole('heading')).toBeTruthy()
  })

  test('a press outside does not close it; the escape gesture does', async () => {
    await render(<RemoveSongDialog defaultOpen />)
    const popup = screen.getByTestId('popup')
    const outside = popup.parent?.children[0]
    if (!outside || typeof outside === 'string')
      throw new Error('The dialog drew nothing behind it')
    await fireEvent.press(outside)
    expect(screen.getByRole('heading')).toBeTruthy()
    await fireEvent(popup, 'accessibilityEscape')
    expect(screen.queryByRole('heading')).toBeNull()
  })

  test('its answers take the whole width', async () => {
    await render(<RemoveSongDialog defaultOpen />)
    expect(button('Remove').props.className).toContain('self-stretch')
  })
})

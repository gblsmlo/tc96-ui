import { describe, expect, jest, test } from '@jest/globals'
import { recordDialogPartNames } from '@tc96/core/contracts/record-dialog'
import { act, fireEvent, render, screen } from '@testing-library/react-native'
import * as recordDialog from './record-dialog'
import { recordDialogArgs, TaskDialog } from './record-dialog-fixtures'

const { RecordDialog } = recordDialog
const button = (name: string) => screen.getByRole('button', { name })

function deferred() {
  let settle: (accepted: boolean) => void = () => {}
  const promise = new Promise<boolean>((resolve) => {
    settle = resolve
  })
  return { promise, settle }
}

describe('RecordDialog', () => {
  test('exports every part of the contract', () => {
    for (const name of recordDialogPartNames)
      expect(recordDialog[name]).toBeInstanceOf(Function)
  })

  test('takes what the person types and closes after an accepted save', async () => {
    const onSubmit = jest.fn(() => true)
    const onOpenChange = jest.fn()
    await render(
      <TaskDialog
        {...recordDialogArgs}
        onOpenChange={onOpenChange}
        onSubmit={onSubmit}
        open
      />,
    )
    await fireEvent.press(button('Save'))
    expect(onSubmit).not.toHaveBeenCalled()
    await fireEvent.changeText(screen.getByLabelText('Title'), 'Practice')
    await fireEvent.press(button('Save'))
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onOpenChange.mock.calls).toEqual([[false]])
    expect(screen.queryByLabelText('Title')).toBeNull()
  })

  test('while it saves, it runs once and cannot be closed', async () => {
    const { promise, settle } = deferred()
    const onSubmit = jest.fn(() => promise)
    const onOpenChange = jest.fn()
    await render(
      <RecordDialog
        {...recordDialogArgs}
        onOpenChange={onOpenChange}
        onSubmit={onSubmit}
        open
      />,
    )
    await fireEvent.press(button('Save'))
    await fireEvent.press(button('Saving'))
    await fireEvent.press(button('Cancel'))
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onOpenChange).not.toHaveBeenCalled()
    await act(async () => settle(true))
    expect(onOpenChange.mock.calls).toEqual([[false]])
  })

  test('a rejected save keeps it open and lets the person try again', async () => {
    const onSubmit = jest
      .fn<() => Promise<boolean>>()
      .mockResolvedValueOnce(false)
      .mockRejectedValueOnce(new Error('offline'))
    const onOpenChange = jest.fn()
    await render(
      <RecordDialog
        {...recordDialogArgs}
        errorMessage="Not saved."
        onOpenChange={onOpenChange}
        onSubmit={onSubmit}
        open
      />,
    )
    await fireEvent.press(button('Save'))
    await fireEvent.press(button('Save'))
    expect(onSubmit).toHaveBeenCalledTimes(2)
    expect(onOpenChange).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent('Not saved.')
  })

  test('stays open after an accepted save with keepOpenOnSuccess', async () => {
    const onOpenChange = jest.fn()
    await render(
      <RecordDialog
        {...recordDialogArgs}
        keepOpenOnSuccess
        onOpenChange={onOpenChange}
        open
      />,
    )
    await fireEvent.press(button('Save'))
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  test('the switch to create another keeps it open, from its label too', async () => {
    const onOpenChange = jest.fn()
    await render(
      <TaskDialog {...recordDialogArgs} onOpenChange={onOpenChange} open />,
    )
    await fireEvent.press(screen.getByText('Create another'))
    expect(
      screen.getByRole('switch', { name: 'Create another' }).props.value,
    ).toBe(true)
    await fireEvent.changeText(screen.getByLabelText('Title'), 'Practice')
    await fireEvent.press(button('Save'))
    expect(onOpenChange).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Title').props.value).toBe('')
  })

  test('a save that ends after the dialog closed changes nothing', async () => {
    const { promise, settle } = deferred()
    const onOpenChange = jest.fn()
    const props = {
      ...recordDialogArgs,
      onOpenChange,
      onSubmit: () => promise,
    }
    const { rerender } = await render(<RecordDialog {...props} open />)
    await fireEvent.press(button('Save'))
    await rerender(<RecordDialog {...props} open={false} />)
    await rerender(<RecordDialog {...props} open />)
    await act(async () => settle(true))
    expect(onOpenChange).not.toHaveBeenCalled()
    expect(button('Save')).toBeTruthy()
  })
})

import { describe, expect, jest, test } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { Draft } from './composer-fixtures'

const field = () => screen.getByLabelText('Message')
const send = () => screen.getByRole('button', { name: 'Send' })

describe('Composer', () => {
  test('sends the text with no space around it', async () => {
    const onSubmit = jest.fn()
    await render(<Draft onSubmit={onSubmit} />)
    await fireEvent.changeText(field(), ' Hello\nAna ')
    await fireEvent.press(send())
    expect(onSubmit).toHaveBeenCalledWith('Hello\nAna')
    expect(field()).toHaveDisplayValue('')
  })

  test('does not send an empty text, unless allowed', async () => {
    const onSubmit = jest.fn()
    const { rerender } = await render(<Draft onSubmit={onSubmit} value="  " />)
    expect(send()).toBeDisabled()
    await rerender(<Draft allowEmpty onSubmit={onSubmit} value="  " />)
    await fireEvent.press(send())
    expect(onSubmit).toHaveBeenCalledWith('')
  })

  test('submitDisabled still lets the person write', async () => {
    await render(<Draft submitDisabled value="One more" />)
    expect(send()).toBeDisabled()
    await fireEvent.changeText(field(), 'One more thing')
    expect(field()).toHaveDisplayValue('One more thing')
  })

  test('disabled stops the field and the button', async () => {
    await render(<Draft disabled value="Hello" />)
    expect(field()).toBeDisabled()
    expect(send()).toBeDisabled()
  })
})
